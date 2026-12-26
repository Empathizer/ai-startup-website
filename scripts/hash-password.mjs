// Make the ADMIN_PASSWORD_HASH value for .env.local and Vercel.
// Usage: node scripts/hash-password.mjs "your strong password"
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 10) {
  console.error('Give a password of at least 10 characters: node scripts/hash-password.mjs "your password"');
  process.exit(1);
}
const salt = randomBytes(16);
console.log(`scrypt:${salt.toString("hex")}:${scryptSync(password, salt, 64).toString("hex")}`);
