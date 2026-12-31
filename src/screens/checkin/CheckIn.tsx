import { useWords } from '../../words/index.ts';
import './CheckIn.css';
import { NumberDisplay } from './NumberDisplay.tsx';

export function CheckIn() {
  const words = useWords();
  return (
    <div className="checkin">
      <section className="checkin-typed">
        <h1>{words.checkIn.prompt}</h1>
        <NumberDisplay digits="" />
      </section>
    </div>
  );
}
