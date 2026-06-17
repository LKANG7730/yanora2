"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { normalizeLocale } from "@/lib/uiText";

type Overview = {
  stats: {
    customers: number;
    analysisRequests: number;
    paid: number;
    pendingPayment: number;
  };
  customers: {
    id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
  }[];
  analysisRequests: {
    id: string;
    customerEmail?: string;
    profile: {
      phone: string;
      country: string;
      age: string;
      concern: string;
      surgeryPreference: string;
    };
    photos: { slot: string; name: string }[];
    payment: {
      provider: string;
      status: string;
      amount: number;
      currency: string;
      reference: string;
    };
    createdAt: string;
  }[];
};

const labels = {
  zh: {
    title: "YANORA 后台管理",
    subtitle: "客户、面部照片提交、资料表单与付款状态集中查看。",
    back: "返回网站",
    customers: "客户",
    requests: "分析申请",
    paid: "已付款",
    pending: "待付款",
    customerList: "客户登录 / 注册",
    requestList: "预约分析资料",
    empty: "暂无数据",
    payment: "付款",
    photos: "照片",
  },
  en: {
    title: "YANORA Admin",
    subtitle: "Review customers, uploaded facial photos, intake forms, and payment status.",
    back: "Back to site",
    customers: "Customers",
    requests: "Requests",
    paid: "Paid",
    pending: "Pending",
    customerList: "Customer Login / Registration",
    requestList: "Analysis Intake",
    empty: "No data yet",
    payment: "Payment",
    photos: "Photos",
  },
  ar: {
    title: "إدارة YANORA",
    subtitle: "مراجعة العملاء وصور الوجه والنماذج وحالة الدفع.",
    back: "العودة للموقع",
    customers: "العملاء",
    requests: "الطلبات",
    paid: "مدفوع",
    pending: "قيد الدفع",
    customerList: "تسجيل العملاء",
    requestList: "بيانات التحليل",
    empty: "لا توجد بيانات بعد",
    payment: "الدفع",
    photos: "الصور",
  },
  fr: {
    title: "Administration YANORA",
    subtitle: "Consultez les clients, photos faciales, formulaires et statuts de paiement.",
    back: "Retour au site",
    customers: "Clients",
    requests: "Demandes",
    paid: "Payé",
    pending: "En attente",
    customerList: "Connexion / inscription client",
    requestList: "Données d'analyse",
    empty: "Aucune donnée",
    payment: "Paiement",
    photos: "Photos",
  },
};

export default function AdminPage() {
  const params = useParams<{ locale?: string }>();
  const locale = normalizeLocale(params.locale);
  const t = labels[locale];
  const [overview, setOverview] = useState<Overview | null>(null);

  useEffect(() => {
    fetch("/api/admin/overview")
      .then((response) => response.json())
      .then(setOverview)
      .catch(() => setOverview(null));
  }, []);

  return (
    <main className="admin-page">
      <style>{`
        .admin-page {
          min-height: 100vh;
          background: #F6F3EE;
          color: #13201B;
          padding: 42px clamp(20px, 5vw, 72px) 72px;
          font-family: Inter, Arial, sans-serif;
        }
        .admin-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 28px;
          margin-bottom: 42px;
        }
        .admin-title {
          margin: 0;
          font-family: "Playfair Display", Georgia, serif;
          font-size: clamp(2.4rem, 6vw, 5.8rem);
          font-weight: 400;
          line-height: 0.95;
        }
        .admin-subtitle {
          max-width: 560px;
          margin-top: 18px;
          color: rgba(19,32,27,0.58);
          line-height: 1.8;
          font-weight: 300;
        }
        .admin-back {
          border: 1px solid rgba(19,32,27,0.16);
          color: #13201B;
          text-decoration: none;
          padding: 14px 18px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-size: 0.68rem;
          white-space: nowrap;
        }
        .admin-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 34px;
        }
        .admin-stat, .admin-panel {
          background: rgba(255,255,255,0.54);
          border: 1px solid rgba(19,32,27,0.08);
          box-shadow: 0 20px 70px rgba(19,32,27,0.06);
        }
        .admin-stat { padding: 22px; }
        .admin-stat strong {
          display: block;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 2.4rem;
          font-weight: 400;
        }
        .admin-stat span, .admin-kicker {
          color: #7A9388;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-size: 0.68rem;
        }
        .admin-grid {
          display: grid;
          grid-template-columns: minmax(280px, 0.82fr) minmax(420px, 1.18fr);
          gap: 18px;
        }
        .admin-panel { padding: 24px; overflow: hidden; }
        .admin-panel h2 {
          margin: 8px 0 22px;
          font-family: "Playfair Display", Georgia, serif;
          font-size: 1.8rem;
          font-weight: 400;
        }
        .admin-row {
          display: grid;
          gap: 7px;
          padding: 16px 0;
          border-top: 1px solid rgba(19,32,27,0.08);
        }
        .admin-row strong { font-weight: 500; }
        .admin-row span, .admin-row p {
          margin: 0;
          color: rgba(19,32,27,0.58);
          font-size: 0.86rem;
          line-height: 1.6;
        }
        .admin-pill {
          display: inline-flex;
          width: fit-content;
          border: 1px solid rgba(122,147,136,0.3);
          color: #7A9388;
          padding: 5px 9px;
          font-size: 0.68rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }
        @media (max-width: 900px) {
          .admin-top { flex-direction: column; }
          .admin-stats, .admin-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="admin-top">
        <div>
          <h1 className="admin-title">{t.title}</h1>
          <p className="admin-subtitle">{t.subtitle}</p>
        </div>
        <Link className="admin-back" href={`/${locale}`}>{t.back}</Link>
      </div>

      <section className="admin-stats">
        <Stat value={overview?.stats.customers ?? 0} label={t.customers} />
        <Stat value={overview?.stats.analysisRequests ?? 0} label={t.requests} />
        <Stat value={overview?.stats.paid ?? 0} label={t.paid} />
        <Stat value={overview?.stats.pendingPayment ?? 0} label={t.pending} />
      </section>

      <section className="admin-grid">
        <div className="admin-panel">
          <div className="admin-kicker">CRM</div>
          <h2>{t.customerList}</h2>
          {!overview?.customers.length && <p>{t.empty}</p>}
          {overview?.customers.map((customer) => (
            <article className="admin-row" key={customer.id}>
              <strong>{customer.name}</strong>
              <span>{customer.email}</span>
              <span>{new Date(customer.createdAt).toLocaleString()}</span>
            </article>
          ))}
        </div>

        <div className="admin-panel">
          <div className="admin-kicker">Analysis</div>
          <h2>{t.requestList}</h2>
          {!overview?.analysisRequests.length && <p>{t.empty}</p>}
          {overview?.analysisRequests.map((request) => (
            <article className="admin-row" key={request.id}>
              <strong>{request.profile.phone} · {request.profile.country} · {request.profile.age}</strong>
              <p>{request.profile.concern}</p>
              <span>{request.profile.surgeryPreference}</span>
              <span>{t.photos}: {request.photos.map((photo) => `${photo.slot}:${photo.name}`).join(" / ")}</span>
              <span className="admin-pill">
                {t.payment}: {request.payment.provider} · {request.payment.status} · {request.payment.amount} {request.payment.currency}
              </span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="admin-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
