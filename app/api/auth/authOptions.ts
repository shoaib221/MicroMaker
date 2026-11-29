import { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/prisma/client";
import bcrypt from "bcrypt";
import { envVar } from "@/config/env";


export const authOptions: NextAuthOptions = {


    // for credential : CredentialsProvider.authorize -> callbacks.signIn -> jwt -> session 
    // for google oauth: GoogleProvider -> callbacks.signIn -> jwt -> session 



    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                console.log("authOptions Credential Provider authorize")
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }
                const user = await prisma.user.findUnique({
                    where: { email: credentials.email },
                });
                if (!user || !user.password) {
                    return null;
                }
                const isValidPassword = await bcrypt.compare(
                    credentials.password,
                    user.password
                );
                if (credentials.email === user.email && isValidPassword) {
                    return {
                        id: user.id,
                        email: user.email,
                        name: user.name,
                        role: user.role,
                    };
                }
                return null;
            },
        }),
        GoogleProvider({
            clientId: envVar.google.clientId,
            clientSecret: envVar.google.clientSecret,
            httpOptions: {
                timeout: 15000, // 15 seconds (in ms)
            },
        }),
    ],

    pages: {
        signIn: "/login",
        error: "/login", // optional: sends auth errors back to /login?error=...
    },
    session: {
        strategy: "jwt",
    },

    secret: envVar.nextAuth.secret,


    callbacks: {

        async signIn({ user, account }) {
            console.log("authOptions signIn callback", user, account)

            if (account?.provider === "google") {
                if (!user.email) {
                    return false;
                }

                const email = user.email.trim().toLowerCase();

                try {
                    let existingUser = await prisma.user.findUnique({
                        where: { email },
                    });

                    if (!existingUser) {
                        existingUser = await prisma.user.create({
                            data: {
                                email,
                                name: user.name ?? "User",
                                image: user.image ?? null,
                                password: "",
                                role: "worker",
                            },
                        });
                    }

                    user.id = String(existingUser.id);
                    // (user as typeof user & { role?: string }).role = existingUser.role;
                    return true;
                } catch (error) {
                    console.error("OAuth signIn DB error:", error);
                    return false;
                }
            }

            return true;
        },


        // Runs after token is created / updated
        async jwt({ token, user }) {
            console.log("auth options jwt callback ", token, user)
            if (user) {
                token.id = user.id;
                token.email = user.email;
                token.name = user.name;
                //token.role = user.role; // if you have role
            }
            return token;
        },

        // Runs after session is returned to frontend
        async session({ session, token }) {
            console.log("auth options session callback", session, token)
            if (session.user) {
                //session.user.id = token.id;
                session.user.email = token.email;
                session.user.name = token.name;
                //session.user.role = token.role;
            }
            return session;
        },
    }
}

