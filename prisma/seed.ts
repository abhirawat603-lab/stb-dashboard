import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Delete old data
  await prisma.moduleUpdate.deleteMany();
  await prisma.module.deleteMany();
  await prisma.project.deleteMany();

  // Create ATV Project
  await prisma.project.create({
    data: {
      name: "ATV STB",
      version: "v1.2.0",
      status: "Testing",
      startDate: new Date("2026-07-10"),
      expectedEndDate: new Date("2026-07-30"),

      modules: {
        create: [
          {
            name: "Live TV",
            totalTestCases: 120,
            totalPass: 80,
            totalFail: 5,
            totalBlocked: 2,
          },
          {
            name: "Settings",
            totalTestCases: 80,
            totalPass: 60,
            totalFail: 8,
            totalBlocked: 2,
          },
          {
            name: "Network",
            totalTestCases: 150,
            totalPass: 100,
            totalFail: 10,
            totalBlocked: 5,
          },
          {
            name: "Apps",
            totalTestCases: 90,
            totalPass: 70,
            totalFail: 4,
            totalBlocked: 1,
          },
        ],
      },
    },
  });

  // Create IPTV Project
  await prisma.project.create({
    data: {
      name: "IPTV STB",
      version: "v3.5.1",
      status: "Testing",
      startDate: new Date("2026-07-12"),
      expectedEndDate: new Date("2026-08-05"),

      modules: {
        create: [
          {
            name: "VOD",
            totalTestCases: 100,
            totalPass: 60,
            totalFail: 10,
            totalBlocked: 5,
          },
          {
            name: "EPG",
            totalTestCases: 80,
            totalPass: 50,
            totalFail: 8,
            totalBlocked: 2,
          },
        ],
      },
    },
  });

  console.log("✅ Database Seeded Successfully");
}

main()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });