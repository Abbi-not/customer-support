const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  // Hash password
  const password = await bcrypt.hash("password123", 10);

  // Manager
  await prisma.user.upsert({
    where: { email: "manager@example.com" },
    update: {},
    create: {
      name: "Manager User",
      email: "manager@example.com",
      password,
      role: "MANAGER",
    },
  });

  // Agent
  await prisma.user.upsert({
    where: { email: "agent@example.com" },
    update: {},
    create: {
      name: "Support Agent",
      email: "agent@example.com",
      password,
      role: "AGENT",
    },
  });

  // Customer
  await prisma.user.upsert({
    where: { email: "customer@example.com" },
    update: {},
    create: {
      name: "Customer One",
      email: "customer@example.com",
      password,
      role: "CUSTOMER",
    },
  });
}

main()
  .then(async () => {
    console.log("✅ Database seeded.");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
