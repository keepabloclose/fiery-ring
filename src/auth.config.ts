import type { NextAuthConfig } from "next-auth"

export const authConfig = {
    providers: [], // Providers are defined in auth.ts to avoid Prisma import here
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = (user as any).role
                token.rank = (user as any).rank
                token.xp = (user as any).xp
            }
            return token
        },
        async session({ session, token }) {
            if (token.sub && session.user) {
                session.user.id = token.sub
                session.user.role = token.role as string
                // @ts-ignore
                session.user.rank = token.rank as string
                // @ts-ignore
                session.user.xp = token.xp as number
            }
            return session
        }
    },
    session: { strategy: "jwt" },
} satisfies NextAuthConfig
