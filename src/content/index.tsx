import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import cssText from './styles.css?inline';

// Mount React inside Shadow DOM to isolate styles from X/Twitter
const host = document.createElement('div');
host.id = 'btl-root';
document.body.appendChild(host);

const shadow = host.attachShadow({ mode: 'open' });

// Inject Tailwind CSS into shadow DOM
const style = new CSSStyleSheet();
style.replaceSync(cssText);
shadow.adoptedStyleSheets = [style];

const mountPoint = document.createElement('div');
shadow.appendChild(mountPoint);

createRoot(mountPoint).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
