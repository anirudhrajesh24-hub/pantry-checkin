import { Tick } from '../../parts/Tick.tsx';
import { EXTRA_TOOLS } from '../../rules/settings.ts';
import { useWords } from '../../words/index.ts';
import type { PartProps } from './Settings.tsx';

export function ExtraTools({ settings, change }: PartProps) {
  const words = useWords().tools;
  const { extraTools } = settings;
  return (
    <>
      <p>{words.explained}</p>
      {EXTRA_TOOLS.map((tool) => (
        <div key={tool}>
          <Tick
            label={words[tool].name}
            ticked={extraTools.includes(tool)}
            onChange={(ticked) =>
              void change({
                extraTools: EXTRA_TOOLS.filter((each) =>
                  each === tool ? ticked : extraTools.includes(each),
                ),
              })
            }
          />
          <p>{words[tool].about}</p>
        </div>
      ))}
    </>
  );
}
