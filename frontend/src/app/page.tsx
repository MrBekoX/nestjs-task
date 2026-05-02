import { Suspense } from 'react';
import { CharacterExplorer } from '@/components/CharacterExplorer';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <main className="container">
      <header className="header">
        <h1>Character Explorer</h1>
        <p>
          Browse the multiverse — search by name or description and filter by
          status and gender. All filtering happens server-side via GraphQL.
        </p>
      </header>

      <Suspense fallback={<div className="state">Loading…</div>}>
        <CharacterExplorer />
      </Suspense>
    </main>
  );
}
