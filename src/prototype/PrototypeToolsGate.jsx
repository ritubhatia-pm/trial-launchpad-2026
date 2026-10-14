import { lazy, Suspense } from 'react';

const PrototypeTools = lazy(() => import('./PrototypeTools'));

export default function PrototypeToolsGate() {
  if (typeof window === 'undefined') return null;
  if (new URLSearchParams(window.location.search).get('prototype') !== '1') return null;
  return (
    <Suspense fallback={null}>
      <PrototypeTools />
    </Suspense>
  );
}
