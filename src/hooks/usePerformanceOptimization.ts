import { useEffect } from 'react';

export const usePerformanceOptimization = () => {
  useEffect(() => {
    // フォント読み込みを最適化する
    const optimizeFontLoading = () => {
      if ('fonts' in document) {
        Promise.all([
          document.fonts.load('400 16px Montserrat'),
          document.fonts.load('700 16px Montserrat'),
        ]).then(() => {
          document.body.classList.add('fonts-loaded');
        });
      }
    };

    // スクロール時のレイアウト再計算を抑える
    const optimizeScrollPerformance = () => {
      let ticking = false;

      const updateScrollPosition = () => {
        // DOMの読み書きをまとめて実行する
        requestAnimationFrame(() => {
          ticking = false;
        });
      };

      const onScroll = () => {
        if (!ticking) {
          requestAnimationFrame(updateScrollPosition);
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        window.removeEventListener('scroll', onScroll);
      };
    };

    optimizeFontLoading();
    const cleanup = optimizeScrollPerformance();

    return cleanup;
  }, []);
};
