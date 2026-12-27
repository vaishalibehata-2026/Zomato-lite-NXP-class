import { neon } from "@neondatabase/serverless";
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is not configured. Add your Neon connection string to the environment.");
export const sql = neon(databaseUrl);
