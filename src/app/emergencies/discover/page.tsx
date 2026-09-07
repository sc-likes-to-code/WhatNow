import React from 'react';
import { GuidedUncertaintyFlow } from '@/components/discovery/GuidedUncertaintyFlow';

export const metadata = {
  title: "I'm Not Sure What To Do — WhatNow?",
  description: 'Guided diagnostic tool to help you identify your emergency and get verified immediate response steps.',
};

export default function DiscoverPage() {
  return (
    <div className="min-h-screen bg-warm-50">
      <GuidedUncertaintyFlow />
    </div>
  );
}
