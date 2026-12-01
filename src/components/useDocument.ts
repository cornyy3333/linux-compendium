import { useEffect } from 'react';
import { useStore } from '../state';

export function useDocument(title?: string, path?: string) {
  const { visit } = useStore();
  useEffect(() => {
    if (title && path) {
      document.title = title + ' · Linux Compendium';
      visit({ title, path });
    }
    // A document is recorded when its identity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, path]);
}
