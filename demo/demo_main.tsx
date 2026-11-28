import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { CompletenessPanel } from '../src/CompletenessPanel';
import {
  MOCK_SUMMARY, MOCK_MANAGERS, MOCK_FIELD_GAPS, MOCK_STATS, MOCK_UNQUALIFIED,
} from '../src/mock';
import 'tdesign-react/es/style/index.css';
import '../src/styles.css';

/** Demo: ?drawer=1 auto-opens the unqualified drawer (for screenshot flow). */
function Shell() {
  const autoOpen = new URLSearchParams(location.search).get('drawer') === '1';
  useEffect(() => {
    if (!autoOpen) return;
    const t = setTimeout(() => {
      document.querySelector<HTMLElement>('[data-testid="open-drawer-btn"]')?.click();
    }, 400);
    return () => clearTimeout(t);
  }, [autoOpen]);

  return (
    <div style={{ padding: 24, background: '#fff' }}>
      <CompletenessPanel
        summary={MOCK_SUMMARY}
        managers={MOCK_MANAGERS}
        fieldGaps={MOCK_FIELD_GAPS}
        stats={MOCK_STATS}
        unqualified={MOCK_UNQUALIFIED}
      />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Shell />
  </StrictMode>,
);
