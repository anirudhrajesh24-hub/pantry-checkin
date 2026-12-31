import type { ButtonHTMLAttributes } from 'react';
import './Button.css';
import { Icon, type IconName } from './Icon.tsx';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** "main" is the one obvious thing to press. Use it once per screen. */
  look?: 'main' | 'plain' | 'remove';
  huge?: boolean;
  icon?: IconName;
}

export function Button({ look = 'plain', huge, icon, children, ...rest }: Props) {
  return (
    <button
      type="button"
      className={`button button-${look}${huge ? ' button-huge' : ''}`}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  );
}
