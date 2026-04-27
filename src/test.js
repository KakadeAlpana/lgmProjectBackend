const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: {
      name: "Alpana",
      email: "alpana@gmail.com",
      password: "123456",
      phone: "9876543210"
    }
  });

  console.log(user);
}

main();