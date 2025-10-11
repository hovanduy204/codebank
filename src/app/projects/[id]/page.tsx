export const dynamic = 'force-dynamic';

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import ProjectDetailClient from '@/components/ProjectDetailClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Chi tiết dự án ${id} | codebank`,
    description: 'Chi tiết dự án codebank',
  };
}

export default async function ProjectDetail({ params }: PageProps) {
  const { id } = await params;
  
  if (!id) return notFound();

  return (
    <>
      <Navigation />
      <ProjectDetailClient projectId={id} />
    </>
  );
}