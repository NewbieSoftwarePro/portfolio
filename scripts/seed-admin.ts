/**
 * scripts/seed-admin.ts
 *
 * Seeds the first (and only) Admin user:
 *  1. Creates the user in Supabase Authentication
 *  2. Creates the matching row in the `profiles` table, linked via auth_user_id
 *
 * Run locally with: npx tsx scripts/seed-admin.ts
 *
 * The password is read from SEED_ADMIN_PASSWORD in your .env file —
 * never hardcode a real password directly in this file. This file is
 * committed to git, so anything written in it literally is permanently
 * exposed in your repo's history.
 */

import { createClient } from "@supabase/supabase-js";
import { PrismaClient } from "@prisma/client";

const ADMIN_EMAIL = "admin@wajihaaslam.dev";
const ADMIN_NAME = "Wajiha Aslam";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const adminPassword = process.env.SEED_ADMIN_PASSWORD;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in your .env file."
  );
}

if (!adminPassword) {
  throw new Error(
    "Missing SEED_ADMIN_PASSWORD in your .env file. Add it there — never hardcode a real password in this script."
  );
}

const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const prisma = new PrismaClient();

async function seedAdmin() {
  console.log(`Creating Admin user: ${ADMIN_EMAIL} ...`);

  const { data: authData, error: authError } =
    await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: adminPassword,
      email_confirm: true,
    });

  if (authError) {
    throw new Error(`Supabase Auth error: ${authError.message}`);
  }

  const authUserId = authData.user.id;
  console.log(`Auth user created with id: ${authUserId}`);

  const profile = await prisma.profile.create({
    data: {
      authUserId,
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      role: "Admin",
    },
  });

  console.log("Profile created:", profile);
  console.log("\nDone. You can now log in with your seeded Admin credentials.");
}

seedAdmin()
  .catch((err) => {
    console.error("Seeding failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });