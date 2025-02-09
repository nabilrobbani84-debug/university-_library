import NextAuth from "next-auth";
import CredentialsProvider from 'next-auth/providers/credentials';
import { db } from "./database/drizzle";
import {users} from "@/database/schema";
import { eq } from "drizzle-orm";

export const { handlers, signIn, signOut, auth } = NextAuth({
    session: {
        strategy: "jwt",
    },
    providers: [
        CredentialsProvider({
            async authorize(credentials) {
                if(!credentials?.email || !credentials?.password) {
                    return null;
                }

                const user = await db
                    .select()PgSelectBuilder<undefined>
                    .from(users)PgSelectBase<any, any, "single">
                    .where(eq(users.email, credentials.email))
            },
    })];
});
