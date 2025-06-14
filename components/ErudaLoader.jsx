// app/components/ErudaLoader.jsx
'use client';

import { useEffect } from 'react';

export default function ErudaLoader() {
  useEffect(() => {
    // injecta el <script> del CDN
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/eruda';
    s.onload = () => {
      if (window.eruda) window.eruda.init();
    };
    document.body.appendChild(s);
  }, []);

  return null;
}
