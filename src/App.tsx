import { useWords } from './words/index.ts';

export function App() {
  const words = useWords();
  return (
    <main>
      <h1>{words.siteName}</h1>
      <p>A simple check-in for small food pantries. We are still building it.</p>
    </main>
  );
}
