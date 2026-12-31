import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { useWords } from '../../words/index.ts';

/** Comes before setup on an iPad. There is no way past it, so no family can be lost. */
export function HomeScreenSteps({ onBack }: { onBack: () => void }) {
  const words = useWords();
  const { title, why, steps, already } = words.homeScreen;
  return (
    <Frame>
      <div className="page">
        <h1>{title}</h1>
        <p>{why}</p>
        <ol className="steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{already}</p>
        <div className="actions">
          <Button icon="back" onClick={onBack}>
            {words.setup.back}
          </Button>
        </div>
      </div>
    </Frame>
  );
}
