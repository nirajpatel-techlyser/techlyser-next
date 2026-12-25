import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAuthSecret, normalizeAuthEnv } from "@/lib/env";

normalizeAuthEnv();

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

class DatabaseUnavailableError extends CredentialsSignin {
  code = "DatabaseUnavailable";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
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
          console.error("[auth] authorize failed:", error);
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
