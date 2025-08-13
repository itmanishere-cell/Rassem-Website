'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import NProgress from 'nprogress';

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    NProgress.configure({ showSpinner: false });
    // The NProgress.start() is now handled by link clicks or router events
    // if you wrap the Link component. For this simple case, we rely on
    // the completion of navigation to stop the progress bar.
    
    // We call done() on every route change.
    NProgress.done();

    return () => {
      // NProgress.start() should be called on navigation start.
      // This is harder to do in the app router with just hooks.
      // A common pattern is to wrap `next/link`.
      // For now, we assume something else starts it.
      // A simple `onClick` on links would be a good start.
      // But for this component, we only manage the `done` state.
    };
  }, [pathname, searchParams]);


  // A more robust solution would involve a custom Link component
  // or listening to router events if Next.js exposes them for app router.
  // For now, let's make sure it starts on any click and stops on nav change.
   useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      const targetUrl = (event.currentTarget as HTMLAnchorElement).href;
      const currentUrl = window.location.href;
      if (targetUrl !== currentUrl) {
        NProgress.start();
      }
    };

    const handleMutation: MutationCallback = () => {
      const anchors = document.querySelectorAll('a');
      anchors.forEach(a => a.addEventListener('click', handleAnchorClick));
    };

    const mutationObserver = new MutationObserver(handleMutation);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.history.pushState = new Proxy(window.history.pushState, {
      apply: (target, thisArg, argArray) => {
        NProgress.done();
        return target.apply(thisArg, argArray);
      },
    });

  }, []);


  return null;
}
