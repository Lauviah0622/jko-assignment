
import { PrismaClient } from '../generated/prisma/client';
import { PrismaPg } from "@prisma/adapter-pg";
import { faker } from '@faker-js/faker';
import dotenv from 'dotenv'

dotenv.config()

const connectionString = process.env.DATABASE_URL!

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

const getRandomElements = <T>(input: T[], max: number): T[] => {
  const res = [...input];

  const count = Math.max(Math.ceil(Math.random() * max), 1);

  while (res.length > count) {
    const targetIndex = Math.floor(Math.random() * res.length);
    res.splice(targetIndex, 1);
  }

  return res;
}; 

async function main(typesCount: number, itemsCount: number) {
  const itemTypes = Array.from(new Array(typesCount), () => {
  const word = faker.commerce.product()
  return {
    key: word.toLowerCase(),
    name: word,
  };
}).filter(
    (item, _, arr) => {
      return (
        arr.findIndex((v) => {
          return v.key === item.key;
        }) > 0
      );
    },
  );

  const result = await prisma.itemTypes.createManyAndReturn({
    data: itemTypes,
    skipDuplicates: true,
  });

  const items = Array.from(new Array(itemsCount), () => {
    const types = getRandomElements(result, 3);

    return {
      avatar: faker.image.avatar(),
      name: faker.company.name(),
      desc: faker.commerce.productDescription(),
      types: types.map((t) => t.key),
    };
  });

  await prisma.items.createMany({
    data: items,
    skipDuplicates: true,
  });
  
}

main(10, 100)
  .catch(console.error)
  .finally(() => prisma.$disconnect())