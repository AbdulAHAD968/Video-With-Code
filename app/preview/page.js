'use client';

import React, { Suspense, use } from 'react';
import dynamic from 'next/dynamic';

const VideoComposition = dynamic(() => import('@/components/VideoComposition'), {
  ssr: false,
  loading: () => <div style={{ width: 1920, height: 1080, background: '#000814' }} />,
});

// Fetch starts the instant this module is evaluated — before React mounts.
// By the time @editframe/elements sets EF_REGISTERED (which triggers the CLI's
// waitForMediaDurations), this promise is already resolved, so use() won't
// suspend and VideoComposition's very first DOM commit carries real data.
const sessionPromise =
  typeof window !== 'undefined'
    ? fetch('/api/render-session')
        .then((r) => r.json())
        .catch(() => null)
    : Promise.resolve(null);

function PreviewContent() {
  const videoData = use(sessionPromise);

  return (
    <div style={{ width: 1920, height: 1080, overflow: 'hidden' }}>
      <VideoComposition data={videoData} />
    </div>
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={<div style={{ width: 1920, height: 1080, background: '#000814' }} />}>
      <PreviewContent />
    </Suspense>
  );
}
