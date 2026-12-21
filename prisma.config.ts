import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: ".env.local", quiet: true });

// DATABASE_URL dibaca dari .env.local (lokal) atau Environment Variables (Vercel)
export default defineConfig({ schema: "prisma/schema.prisma" });
