/**
 * scripts/seed-admin.ts
 *
 * Seeds the first (and only) Admin user:
 *  1. Creates the user in Supabase Authentication
 *  2. Creates the matching row in the `profiles` table, linked via auth_user_id
 *
 * Run locally with: npx tsx scripts/seed-admin.ts
 * (requires `tsx` — install with: npm install -D tsx)
 *
 * IMPORTANT: uses the service_role key because creating an Auth user via
 * admin API and bypassing RLS to insert into profiles both require
 * elevated privileges. Never import this file or the service_role key
 * into any client-side code.
 */

import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "@prisma/client";

const ADMIN_EMAIL = "admin@wajihaaslam.dev";
const ADMIN_PASSWORD = "REPLACE_WITH_YOUR_OWN_STRONG_PASSWORD"; // <-- change this before running
const ADMIN_NAME = "Wajiha Aslam";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in your .env file."
  );
}

const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const prisma = new PrismaClient();

async function seedAdmin() {
  if (ADMIN_PASSWORD === "WajihaAslam123") {
    throw new Error(
      "You forgot to set a real ADMIN_PASSWORD in scripts/seed-admin.ts before running this."
    );
  }

  console.log(`Creating Admin user: ${ADMIN_EMAIL} ...`);

  // 1. Create the user in Supabase Auth
  const { data: authData, error: authError } =
    await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true, // skip email verification — this is a seeded admin, not a public signup
    });

  if (authError) {
    throw new Error(`Supabase Auth error: ${authError.message}`);
  }

  const authUserId = authData.user.id;
  console.log(`Auth user created with id: ${authUserId}`);

  // 2. Create the matching profile row, linked by auth_user_id
  const profile = await prisma.profile.create({
    data: {
      authUserId,
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      role: "Admin",
    },
  });

  console.log("Profile created:", profile);
  console.log("\nDone. You can now log in with:");
  console.log(`  Email:    ${ADMIN_EMAIL}`);
  console.log(`  Password: (whatever you set in ADMIN_PASSWORD)`);
}

seedAdmin()
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });