import React from 'react';
import { notFound } from 'next/navigation';
import { getEmergencyBySlug, allEmergencies } from '@/data/emergencies';
import { EmergencyView } from '@/components/emergency/EmergencyView';
import type { Metadata } from 'next';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return allEmergencies.map((e) => ({
    slug: e.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const scenario = getEmergencyBySlug(params.slug);

  if (!scenario) {
    return {
      title: 'Emergency Not Found — WhatNow?',
    };
  }

  return {
    title: `${scenario.title} — WhatNow? Emergency Guide`,
    description: scenario.shortDescription,
    openGraph: {
      title: `${scenario.title} — WhatNow?`,
      description: scenario.shortDescription,
    },
  };
}

export default function EmergencySlugPage({ params }: Props) {
  const scenario = getEmergencyBySlug(params.slug);

  if (!scenario) {
    notFound();
  }

  return <EmergencyView scenario={scenario} />;
}
