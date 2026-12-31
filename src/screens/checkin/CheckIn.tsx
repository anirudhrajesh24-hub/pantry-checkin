import { useState } from 'react';
import { ID_LENGTH } from '../../rules/familyId.ts';
import { useWords } from '../../words/index.ts';
import './CheckIn.css';
import { NumberDisplay } from './NumberDisplay.tsx';
import { NumberPad } from './NumberPad.tsx';
import { useNumberKeys } from './useNumberKeys.ts';

export function CheckIn() {
  const words = useWords();
  const [digits, setDigits] = useState('');

  const addDigit = (digit: string) =>
    setDigits((typed) => (typed + digit).slice(0, ID_LENGTH));
  const keys = {
    onDigit: addDigit,
    onBack: () => setDigits((typed) => typed.slice(0, -1)),
    onClear: () => setDigits(''),
  };
  useNumberKeys(true, keys);

  return (
    <div className="checkin">
      <section className="checkin-typed">
        <h1>{words.checkIn.prompt}</h1>
        <NumberDisplay digits={digits} />
      </section>
      <NumberPad {...keys} />
    </div>
  );
}
