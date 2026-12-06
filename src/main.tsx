import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SettingsProvider } from './hooks/useSettings';
import { WindowProvider } from './components/WindowManager/WindowManager';
import App from './App';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <WindowProvider>
        <App />
      </WindowProvider>
    </SettingsProvider>
  </StrictMode>,
);
