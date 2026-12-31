import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { useWords } from '../../words/index.ts';
import './CameraScan.css';

const LOOK_EVERY_MS = 150;
/** Enough to tell the bars apart, and small enough for an old tablet to keep up. */
const WIDEST_PICTURE = 800;
/** The part of the picture inside the box on the screen. */
const BOX = { width: 0.8, height: 0.4 };

interface Props {
  onNumber: (id: string) => void;
  onBack: () => void;
}

/** Reads a card with the device's camera. Each picture is looked at and thrown away. */
export function CameraScan({ onNumber, onBack }: Props) {
  const words = useWords().camera;
  const video = useRef<HTMLVideoElement>(null);
  const [problem, setProblem] = useState<'refused' | 'none' | null>(null);
  const found = useEffectEvent(onNumber);

  useEffect(() => {
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;

    const start = async () => {
      // Loaded only here, so pantries that never use it don't wait for it.
      const { readBarcode } = await import('./readBarcode.ts');
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 } },
      });
      const screen = video.current;
      if (stopped || !screen) return stream.getTracks().forEach((track) => track.stop());
      screen.srcObject = stream;
      await screen.play();

      const canvas = document.createElement('canvas');
      const pen = canvas.getContext('2d', { willReadFrequently: true })!;
      const look = () => {
        if (stopped) return;
        const wide = screen.videoWidth * BOX.width;
        const tall = screen.videoHeight * BOX.height;
        if (wide > 0 && tall > 0) {
          const smaller = Math.min(1, WIDEST_PICTURE / wide);
          canvas.width = Math.round(wide * smaller);
          canvas.height = Math.round(tall * smaller);
          const left = (screen.videoWidth - wide) / 2;
          const top = (screen.videoHeight - tall) / 2;
          const { width, height } = canvas;
          pen.drawImage(screen, left, top, wide, tall, 0, 0, width, height);
          const id = readBarcode(pen.getImageData(0, 0, width, height));
          if (id) return found(id);
        }
        timer = setTimeout(look, LOOK_EVERY_MS);
      };
      look();
    };

    start().catch((error: unknown) => {
      if (stopped) return;
      const refused = error instanceof DOMException && error.name === 'NotAllowedError';
      setProblem(refused ? 'refused' : 'none');
    });
    return () => {
      stopped = true;
      clearTimeout(timer);
      // Turns the camera's light off.
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <div className="page camera">
      <h1>{words.title}</h1>
      {problem ? (
        <Notice>{words[problem]}</Notice>
      ) : (
        <>
          <p>{words.hint}</p>
          <div className="camera-view">
            <video ref={video} muted playsInline />
          </div>
        </>
      )}
      <div className="actions">
        <Button icon="back" onClick={onBack}>
          {words.back}
        </Button>
      </div>
    </div>
  );
}
