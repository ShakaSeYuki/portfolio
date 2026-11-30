import { useEffect } from 'react';
import { getPublicAssetPath } from '../utils/assets';

/**
 * PWA対応としてService Workerを登録する
 * インストール案内はブラウザ標準のUIに任せる（beforeinstallpromptは制御しない）
 */
export const usePWA = () => {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register(getPublicAssetPath('sw.js'))
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }
  }, []);
};
