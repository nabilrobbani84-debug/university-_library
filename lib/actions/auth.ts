"use server";

import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";
import { hash } from "bcryptjs";
import { signIn } from "@/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import ratelimit from "@/lib/ratelimit";
import { workflowClient } from "../workflow";

export const signInWithCredentials = async (
    params: Pick<AuthCredentials, "email" | "password">,
) => {
    const { email, password } = params;

    try {
        const result = await signIn( "credentials", {
            email,
            password,
            redirect: false,
        });
        
        if (result?.error) {
            return {
                success: false,
                error: result.error,
            };
        };
    } catch (error) {
        console.log(error, "Signin error");
        return { 
            success: false, 
            error: "Signin failed" 
        };
    }
};

export const signUp = async (params: AuthCredentials) => {

    const { fullName, email, universityId, universityCard, password } = params;

    const ip = (await headers().get("x-fowraded-for") || "127.0.0.1");
    const { success } = await ratelimit.limit(ip);

    if(!success) return redirect('/too-fast');

    //Check if the user already exist
    const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

    if (existingUser.length > 0) {
        return {
            success: false,
            error: "User already exist",
        };
    } const hashedPassword = await hash(password, 10);

    try {
        await db.insert(users).values({
            fullName,
            email,
            universityId,
            password: hashedPassword,
            universityCard
        });

        await workflowClient.trigger({
          url: '${config.env.prodApiEndpoint}/api/workflows/onboarding',  
          body: {
            email,
            fullName,
          }
        })

        // await signInWithCredentials({
        //     email,
        //     password
        // });

        return {
            success: true
        };

    } catch (error ) {
        console.log (error, "Signup error");
        return {
            success: false,
            error: "Signup failed"
        };
    };    


};


    