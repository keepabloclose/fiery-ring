import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"
import { authConfig } from "./auth.config"

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(db),
    ...authConfig,
    providers: [
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                const email = credentials.email as string
                const password = credentials.password as string

                const user = await db.user.findUnique({
                    where: { email }
                })

                if (!user) {
                    throw new Error("Usuario no encontrado. Debes afiliarte con un código válido.")
                }

                if (user.password !== password) {
                    throw new Error("Credenciales inválidas")
                }

                return user
            },
        }),
    ],
})
