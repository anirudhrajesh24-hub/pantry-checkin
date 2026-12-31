import { type ReactNode, useEffect, useEffectEvent, useRef } from 'react';
import { createPortal } from 'react-dom';
import './PrintNow.css';

interface Props {
  children: ReactNode;
  onDone: () => void;
}

/**
 * Opens the print window with only what is inside, and nothing else from the screen.
 * Put it on the page when someone presses Print, and take it away in onDone.
 */
export function PrintNow({ children, onDone }: Props) {
  const paper = useRef<HTMLDivElement>(null);
  const done = useEffectEvent(onDone);

  useEffect(() => {
    let current = true;
    const finish = () => done();
    window.addEventListener('afterprint', finish);

    // Barcodes are pictures. Printing before they are ready leaves blank boxes.
    const pictures = [...(paper.current?.querySelectorAll('img') ?? [])];
    void Promise.allSettled(pictures.map((picture) => picture.decode())).then(() => {
      if (current) window.print();
    });
    return () => {
      current = false;
      window.removeEventListener('afterprint', finish);
    };
  }, []);

  return createPortal(
    <div className="paper" ref={paper}>
      {children}
    </div>,
    document.body,
  );
}
