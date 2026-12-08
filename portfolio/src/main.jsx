import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { Analytics } from '@vercel/analytics/react';
import App from './App';

// The site used hash URLs (/#/projects) before switching to clean paths.
// Rewrite old shared links in place so they still land on the right page.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1));
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* Vercel Web Analytics: cookieless page views, including client-side route changes. */}
    <Analytics />
  </StrictMode>
);
