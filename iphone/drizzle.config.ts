// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./drizzle",
  schema: "./db/schema.ts",
  dialect: "sqlite",
});
