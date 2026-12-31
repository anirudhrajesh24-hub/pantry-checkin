import { type ReactNode, useRef } from 'react';
import { Button } from './Button.tsx';

interface Props {
  children: ReactNode;
  /** File endings to offer, such as ".csv,.xlsx". */
  accept: string;
  look?: 'main' | 'plain';
  onFile: (file: File) => void;
}

/** Opens the device's own file picker. The browser's plain version is small and gray. */
export function FileButton({ children, accept, look = 'main', onFile }: Props) {
  const picker = useRef<HTMLInputElement>(null);
  return (
    <>
      <Button look={look} onClick={() => picker.current?.click()}>
        {children}
      </Button>
      <input
        ref={picker}
        type="file"
        hidden
        accept={accept}
        onChange={(event) => {
          const [file] = event.target.files ?? [];
          // Emptied, so picking the same file again after fixing it still works.
          event.target.value = '';
          if (file) onFile(file);
        }}
      />
    </>
  );
}
