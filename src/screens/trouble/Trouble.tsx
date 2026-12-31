import { Component, type ReactNode } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { kindOfTrouble, type TroubleKind } from '../../rules/trouble.ts';
import { useWords } from '../../words/index.ts';

function TroubleScreen({ kind }: { kind: TroubleKind }) {
  const words = useWords().trouble;
  return (
    <Frame>
      <div className="page">
        <h1>{words.title}</h1>
        <Notice>{words[kind]}</Notice>
        <p>{words.lastThing}</p>
        <div className="actions">
          <Button look="main" onClick={() => location.reload()}>
            {words.reload}
          </Button>
        </div>
      </div>
    </Frame>
  );
}

interface State {
  kind: TroubleKind | null;
}

/**
 * Catches anything that went wrong and was not dealt with, such as a visit that could
 * not be saved. Staying quiet would let a volunteer think it worked. React only offers
 * this as a class.
 */
export class Trouble extends Component<{ children: ReactNode }, State> {
  override state: State = { kind: null };

  static getDerivedStateFromError(error: unknown): State {
    return { kind: kindOfTrouble(error) };
  }

  private readonly notSaved = (event: PromiseRejectionEvent) =>
    this.setState({ kind: kindOfTrouble(event.reason) });

  override componentDidMount() {
    window.addEventListener('unhandledrejection', this.notSaved);
  }

  override componentWillUnmount() {
    window.removeEventListener('unhandledrejection', this.notSaved);
  }

  override render() {
    const { kind } = this.state;
    return kind ? <TroubleScreen kind={kind} /> : this.props.children;
  }
}
