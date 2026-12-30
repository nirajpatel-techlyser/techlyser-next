import NextAuth, { CredentialsSignin, type Session } from "next-auth";
import { headers } from "next/headers";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { logDatabaseError } from "@/lib/db-status";
import { getAuthSecret, normalizeAuthEnv, stripEnvQuotes } from "@/lib/env";
import {
  isLocalAdminBypassAllowed,
  isLocalAdminBypassEnabled,
} from "@/lib/local-admin-bypass";

normalizeAuthEnv();

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

class DatabaseUnavailableError extends CredentialsSignin {
  code = "DatabaseUnavailable";
}

const nextAuth = NextAuth({
  // Credentials + JWT only — PrismaAdapter is for OAuth/DB sessions and
  // can break email/password sign-in in Auth.js v5.
  session: { strategy: "jwt" },
  secret: getAuthSecret(),
  trustHost: true,
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        try {
          const user = await prisma.user.findUnique({
            where: { email: parsed.data.email.trim().toLowerCase() },
          });

          if (!user?.passwordHash) {
            return null;
          }

          const valid = await bcrypt.compare(
            parsed.data.password,
            user.passwordHash,
          );

          if (!valid) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        } catch (error) {
          logDatabaseError("auth", error);
          throw new DatabaseUnavailableError();
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role ?? "ADMIN";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) ?? "ADMIN";
      }
      return session;
    },
  },
});

export const { handlers, signIn, signOut } = nextAuth;

function localAdminSession(): Session {
  return {
    user: {
      id: "local-admin",
      email: stripEnvQuotes(process.env.ADMIN_EMAIL) ?? "admin@localhost",
      name: stripEnvQuotes(process.env.ADMIN_NAME) ?? "Local Admin",
      role: "ADMIN",
    },
    expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };
}

export async function auth(): Promise<Session | null> {
  if (isLocalAdminBypassEnabled() && isLocalAdminBypassAllowed(await headers())) {
    return localAdminSession();
  }
  return nextAuth.auth();
}
