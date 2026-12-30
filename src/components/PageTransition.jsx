import React, {Suspense} from 'react';
import Loader from './Loader';

// Route chunks load on demand. Do not hold a ready page behind a timed overlay.
export default function PageTransition({children}) {
  return <Suspense fallback={<Loader/>}>{children}</Suspense>;
}
