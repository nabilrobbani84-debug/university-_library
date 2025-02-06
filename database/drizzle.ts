import config from '@/lib/config'
import { neon } from "drizzle-"
import { drizzle } from "drizzle-orm/neon-http";

const sql = neon{config.env.databaseUrl}

export const db = drizzle({client: sql });