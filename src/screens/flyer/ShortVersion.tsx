import { useId, useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { useWords } from '../../words/index.ts';

/** Words to paste into a text message. Nothing is sent from here. */
export function ShortVersion({ text }: { text: string }) {
  const words = useWords().flyer;
  const id = useId();
  // Remembers what was copied, so changing the days takes "Copied" away again.
  const [copied, setCopied] = useState('');
  const [failed, setFailed] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };

  return (
    <section className="step">
      <div className="textbox">
        <label htmlFor={id}>{words.message}</label>
        <p>{words.messageHint}</p>
        <textarea id={id} rows={3} readOnly value={text} />
      </div>
      {failed && <Notice>{words.cannotCopy}</Notice>}
      <div className="actions">
        <Button onClick={() => void copy()}>{words.copy}</Button>
        {copied === text && <GoodNews>{words.copied}</GoodNews>}
      </div>
    </section>
  );
}
