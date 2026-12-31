import { Icon, type IconName } from './Icon.tsx';
import './Way.css';

interface Props {
  /** What comes after the # in the address. */
  to: string;
  icon: IconName;
  title: string;
  about: string;
}

/** One large way to go, with a few words about it. */
export function Way({ to, icon, title, about }: Props) {
  return (
    <a className="way" href={`#${to}`}>
      <Icon name={icon} />
      <span>
        <strong>{title}</strong>
        <br />
        {about}
      </span>
    </a>
  );
}
