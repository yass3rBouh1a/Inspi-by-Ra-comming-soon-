import React, { useEffect } from 'react';
import { ComingSoonPage } from './components/ComingSoonPage';

export default function App() {
  useEffect(() => {
    const root = document.documentElement;
    root.style.backgroundColor = '#1D1B18';
    root.style.colorScheme = 'dark';
  }, []);

  return <ComingSoonPage />;
}
