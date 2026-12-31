import { useEffect } from 'react';
import { Linking, Platform } from 'react-native';

import { fromWebAddress, toWebAddress } from '../lib/app-links';

/** Hands every link that opens this app to `onLink`, once. */
export function useAppLinks(scheme: string, onLink: (link: string) => void) {
  useEffect(() => {
    if (Platform.OS === 'web') {
      const receive = () => {
        const link = fromWebAddress(window.location.href, scheme);
        if (!link) return;
        onLink(link);
        // Otherwise a reload would offer the same link again. The router writes the
        // address once more while it starts, so this has to wait until it is done.
        setTimeout(() => {
          window.history.replaceState(window.history.state, '', window.location.pathname);
        }, 0);
      };
      receive();
      window.addEventListener('hashchange', receive);
      return () => window.removeEventListener('hashchange', receive);
    }

    void Linking.getInitialURL().then((url) => {
      if (url) onLink(url);
    });
    const subscription = Linking.addEventListener('url', ({ url }) => onLink(url));
    return () => subscription.remove();
  }, []);
}

export function openAppLink(link: string): Promise<unknown> {
  return Linking.openURL(Platform.OS === 'web' ? toWebAddress(link) : link);
}
