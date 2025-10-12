import { PrismaClient } from "@prisma/client";

let prisma;

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient();
} else {
  if (!global.__prisma) {
    global.__prisma = new PrismaClient();
  }
  prisma = global.__prisma;
}

export { prisma };
// import { PrismaClient } from "@prisma/client";

// const globalForPrisma = globalThis;
// export const prisma = globalForPrisma.prisma || new PrismaClient();

// if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// // import { PrismaClient } from '@prisma/client'

// // let prisma

// // if (process.env.NODE_ENV === 'production') {
// //   prisma = new PrismaClient()
// // } else {
// //   if (!global._prisma) global._prisma = new PrismaClient()
// //   prisma = global._prisma
// // }

// // export default prisma
