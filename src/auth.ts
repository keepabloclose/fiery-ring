import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"
import { z } from "zod"

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(db),
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                // Placeholder simple para demo.
                // En producción se debe usar bcrypt para hash passwords.
                const email = credentials.email as string
                const password = credentials.password as string

                // Buscamos usuario
                const user = await db.user.findUnique({
                    where: { email }
                })

                // Si no existe, error (Registro Cerrado)
                if (!user) {
                    throw new Error("Usuario no encontrado. Debes afiliarte con un código válido.")
                }

                // Verificamos password (simple string comparison for demo logic)
                if (user.password !== password) {
                    throw new Error("Credenciales inválidas")
                }

                return user
            },
        }),
    ],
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
                session.user.rank = token.rank as string
                session.user.xp = token.xp as number
            }
            return session
        }
    },
    session: { strategy: "jwt" },
})
