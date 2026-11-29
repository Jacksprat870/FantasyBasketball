import { neon } from "@neondatabase/serverless";

export async function sql(query: string, params: unknown[] = []) {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }
  const client = neon(process.env.DATABASE_URL);
  return client(query, params);
}
