const bcrypt = require("bcryptjs");
const { readData, writeData, generateId } = require("../src/utils/jsonStore");

const FILE = "admins.json";

async function main() {
  const [, , email, password] = process.argv;

  if (!email || !password) {
    console.log("Usage: node scripts/createAdmin.js <email> <password>");
    process.exit(1);
  }

  const admins = readData(FILE);

  if (admins.find((a) => a.email === email.toLowerCase())) {
    console.log(`An admin with email "${email}" already exists.`);
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const admin = {
    id: generateId(),
    email: email.toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  admins.push(admin);
  writeData(FILE, admins);

  console.log(`Admin created: ${email}`);
  console.log("You can now log in on the Admin page with this email and password.");
}

main();
