"use server";

import { db } from "@/database/drizzle";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";
import { AuthCredentials } from "@/types";

const signUp = async (params: AuthCredentials) => {};
    const { fullName, email, universityId, universityCard, password } = params;

        //Check if the user already exist
        const existingUser = await db
            .select()
            .from(users)
            .where(eq(users.email, email))
            .limit(1);