'use client';

import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const finish = () => setIsLoading(false);

    if (document.readyState === 'complete') {
      finish();
      return;
    }

    window.addEventListener('load', finish, { once: true });
    // Keep the site accessible if an external resource never finishes loading.
    const timeout = window.setTimeout(finish, 10000);
    return () => {
      window.removeEventListener('load', finish);
      window.clearTimeout(timeout);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader-brand" dir="ltr" lang="en">Ali<span className="text-accent">.</span>dev</span>
      <span className="page-loader-spinner" aria-hidden="true" />
      <p>
        <span className="page-loader-ar" lang="ar" dir="rtl">جارٍ تحميل الموقع...</span>
        <span className="page-loader-en" lang="en" dir="ltr">Loading website...</span>
      </p>
    </div>
  );
}
