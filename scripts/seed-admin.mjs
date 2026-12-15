/**
 * Local CLI script to promote an existing AGAPI user account to super_admin.
 * Usage: node scripts/seed-admin.mjs admin@agapicare.in
 * Reads SUPABASE_SERVICE_ROLE_KEY from .env.local (never hardcoded in repo).
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Usage: node scripts/seed-admin.mjs <user-email>");
  process.exit(1);
}

const envPath = path.resolve(process.cwd(), ".env.local");
if (!fs.existsSync(envPath)) {
  console.error("Missing .env.local in project root.");
  process.exit(1);
}

const envVars = Object.fromEntries(
  fs
    .readFileSync(envPath, "utf8")
    .split(/\r?\n/)
    .filter((line) => line && !line.startsWith("#") && line.includes("="))
    .map((line) => {
      const idx = line.indexOf("=");
      return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
    })
);

const url = envVars.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = envVars.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: user, error } = await supabase
  .from("users")
  .select("id, email, full_name")
  .eq("email", email)
  .maybeSingle();

if (error || !user) {
  console.error("User not found in public.users. Register via /register first.");
  process.exit(1);
}

await supabase
  .from("users")
  .update({ role: "super_admin" })
  .eq("id", user.id);

await supabase.from("admin_users").upsert(
  {
    user_id: user.id,
    admin_role: "super_admin",
    department: "Founding Operations",
    is_active: true,
  },
  { onConflict: "user_id" }
);

console.log(`Promoted ${user.email} (${user.full_name}) to super_admin.`);
