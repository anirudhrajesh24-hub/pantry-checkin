import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { WordsProvider } from './words/WordsProvider.tsx';
import { Trouble } from './screens/trouble/Trouble.tsx';
import './updates.ts';
import './styles/fonts.css';
import './styles/base.css';
import { App } from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WordsProvider>
      <Trouble>
        <App />
      </Trouble>
    </WordsProvider>
  </StrictMode>,
);
