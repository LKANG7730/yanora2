import { promises as fs } from "fs";
import path from "path";
import { pbkdf2Sync, randomBytes, timingSafeEqual } from "crypto";

export type PaymentProvider = "stripe" | "paypal" | "apple_pay" | "alipay" | "wechat_pay" | "bank";
export type PaymentStatus = "unpaid" | "pending" | "paid" | "failed" | "refunded";

export type Customer = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  salt: string;
  role: "customer" | "admin";
  createdAt: string;
};

export type AnalysisRequest = {
  id: string;
  customerEmail?: string;
  profile: {
    phone: string;
    country: string;
    age: string;
    concern: string;
    surgeryPreference: string;
  };
  photos: {
    slot: string;
    name: string;
    dataUrl?: string;
  }[];
  payment: {
    provider: PaymentProvider;
    status: PaymentStatus;
    amount: number;
    currency: string;
    reference: string;
  };
  createdAt: string;
  updatedAt: string;
};

type Database = {
  customers: Customer[];
  analysisRequests: AnalysisRequest[];
};

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "yanora-db.json");

const emptyDb: Database = {
  customers: [],
  analysisRequests: [],
};

async function readDb(): Promise<Database> {
  try {
    const content = await fs.readFile(dbPath, "utf8");
    return JSON.parse(content) as Database;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw error;
    await writeDb(emptyDb);
    return emptyDb;
  }
}

async function writeDb(db: Database) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dbPath, JSON.stringify(db, null, 2), "utf8");
}

function id(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}_${randomBytes(4).toString("hex")}`;
}

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  const passwordHash = pbkdf2Sync(password, salt, 120000, 32, "sha256").toString("hex");
  return { passwordHash, salt };
}

export async function createCustomer(input: { name: string; email: string; password: string }) {
  const db = await readDb();
  const email = input.email.trim().toLowerCase();
  if (db.customers.some((customer) => customer.email === email)) {
    throw new Error("EMAIL_EXISTS");
  }

  const { passwordHash, salt } = hashPassword(input.password);
  const customer: Customer = {
    id: id("cus"),
    name: input.name.trim(),
    email,
    passwordHash,
    salt,
    role: "customer",
    createdAt: new Date().toISOString(),
  };

  db.customers.unshift(customer);
  await writeDb(db);
  return { id: customer.id, name: customer.name, email: customer.email, role: customer.role };
}

export async function verifyCustomer(emailInput: string, password: string) {
  const db = await readDb();
  const email = emailInput.trim().toLowerCase();
  const customer = db.customers.find((item) => item.email === email);
  if (!customer) return null;

  const { passwordHash } = hashPassword(password, customer.salt);
  const expected = Buffer.from(customer.passwordHash, "hex");
  const actual = Buffer.from(passwordHash, "hex");
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;

  return { id: customer.id, name: customer.name, email: customer.email, role: customer.role };
}

export async function createAnalysisRequest(input: Omit<AnalysisRequest, "id" | "createdAt" | "updatedAt">) {
  const db = await readDb();
  const now = new Date().toISOString();
  const request: AnalysisRequest = {
    ...input,
    id: id("ana"),
    createdAt: now,
    updatedAt: now,
  };

  db.analysisRequests.unshift(request);
  await writeDb(db);
  return request;
}

export async function listAdminOverview() {
  const db = await readDb();
  return {
    customers: db.customers.map((customer) => ({
      id: customer.id,
      name: customer.name,
      email: customer.email,
      role: customer.role,
      createdAt: customer.createdAt,
    })),
    analysisRequests: db.analysisRequests,
    stats: {
      customers: db.customers.length,
      analysisRequests: db.analysisRequests.length,
      paid: db.analysisRequests.filter((request) => request.payment.status === "paid").length,
      pendingPayment: db.analysisRequests.filter((request) => request.payment.status !== "paid").length,
    },
  };
}
