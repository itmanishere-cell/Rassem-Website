
'use client';

import { useState, useEffect, startTransition } from 'react';
import { usePathname } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NavigationLoader() {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);
  const [previousPath, setPreviousPath] = useState(pathname);

  useEffect(() => {
    // This effect is to detect the start of navigation.
    // We compare the current pathname with the one we stored.
    // If they are different, it means a navigation has started.
    if (pathname !== previousPath) {
      startTransition(() => {
        setIsLoading(true);
      });
    }
  }, [pathname, previousPath]);

  useEffect(() => {
    // This effect is to detect the end of navigation.
    // Once the new pathname is rendered, this effect runs.
    // We update the previousPath to the new one and stop the loader.
    if (isLoading) {
       setPreviousPath(pathname);
       startTransition(() => {
         setIsLoading(false);
       });
    }
  }, [pathname, isLoading]);

  // We add a small delay to prevent flickering for very fast page loads.
  const [showLoader, setShowLoader] = useState(false);
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isLoading) {
      timeout = setTimeout(() => setShowLoader(true), 200);
    } else {
      setShowLoader(false);
    }
    return () => clearTimeout(timeout);
  }, [isLoading]);

  return (
    <div
      className={cn(
        'transition-opacity duration-300',
        showLoader ? 'opacity-100' : 'opacity-0'
      )}
    >
      <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
    </div>
  );
}
