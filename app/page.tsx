import React from 'react';
import { prisma } from '@/lib/prisma';
import ClientProfile from './ClientProfile';

export const dynamic = 'force-dynamic';

export interface ProfilePageData {
  profile: Awaited<ReturnType<typeof prisma.profile.findUnique>>;
  skills: Awaited<ReturnType<typeof prisma.skill.findMany>>;
  languages: Awaited<ReturnType<typeof prisma.language.findMany>>;
  experiences: Awaited<ReturnType<typeof prisma.experience.findMany>>;
  projects: Awaited<ReturnType<typeof prisma.project.findMany>>;
}

async function getData(): Promise<ProfilePageData> {
  try {
    const [profile, skills, languages, experiences, projects] = await Promise.all([
      prisma.profile.findUnique({
        where: { id: 1 },
      }),
      prisma.skill.findMany({
        orderBy: { id: 'asc' },
      }),
      prisma.language.findMany({
        orderBy: { id: 'asc' },
      }),
      prisma.experience.findMany({
        orderBy: { id: 'desc' },
      }),
      prisma.project.findMany({
        orderBy: { id: 'desc' },
      }),
    ]);

    return {
      profile,
      skills,
      languages,
      experiences,
      projects,
    };
  } catch (error) {
    console.error('خطأ في جلب بيانات الصفحة الرئيسية:', error);

    return {
      profile: null,
      skills: [],
      languages: [],
      experiences: [],
      projects: [],
    };
  }
}

export default async function Page() {
  const initialData = await getData();

  return <ClientProfile initialData={initialData} />;
}
