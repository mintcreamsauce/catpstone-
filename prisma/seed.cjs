const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

async function main() {
  const prisma = new PrismaClient();
  const productsPath = path.join(process.cwd(), 'data', 'products.json');
  let products = [];
  if (fs.existsSync(productsPath)) {
    try {
      products = JSON.parse(fs.readFileSync(productsPath, 'utf-8')) || [];
    } catch {}
  }

  for (const p of products) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {
        name: p.name,
        price: p.price,
        image: p.image,
        description: p.description,
        stock: p.stock,
      },
      create: {
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        description: p.description,
        stock: p.stock,
      },
    });
  }

  await prisma.$disconnect();
}

main().catch(async (e) => {
  console.error(e);
  process.exit(1);
});
