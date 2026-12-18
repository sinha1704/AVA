import { connection } from 'next/server';
import { prisma } from '@/lib/prisma';
import AvatekPortal from '@/components/AvatekPortal';

export default async function HomePage() {
  await connection();

  const [solutions, settings] = await Promise.all([
    prisma.solution.findMany({
      where: { isActive: true },
      orderBy: { number: 'asc' },
    }),
    prisma.siteSetting.findMany({
      orderBy: { category: 'asc' },
    }),
  ]);

  return <AvatekPortal initialSolutions={solutions} initialSettings={settings} />;
}
