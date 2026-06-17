import { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import { verifyCustomer } from './serverStore';

export const authConfig: NextAuthConfig = {
  pages: {
    signIn: '/zh/login',
  },
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z.object({
          email: z.string().email(),
          password: z.string().min(8),
        }).safeParse(credentials);

        if (!parsed.success) return null;

        const user = await verifyCustomer(parsed.data.email, parsed.data.password);
        if (!user) return null;
        return user;
      },
    }),
  ],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAuthPage = nextUrl.pathname.includes('/login') || nextUrl.pathname.includes('/register');
      if (isAuthPage) return true;
      return isLoggedIn;
    },
  },
};
