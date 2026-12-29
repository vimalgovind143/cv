import type { ElementType, ReactNode } from 'react';

type RevealTagName =
  | 'div'
  | 'section'
  | 'aside'
  | 'article'
  | 'ul'
  | 'li'
  | 'h1'
  | 'h2'
  | 'p'
  | 'span';

type RevealProps = {
  children: ReactNode;
  /** Accepted for existing call sites; has no effect. */
  delay?: number;
  /** Accepted for existing call sites; has no effect. */
  y?: number;
  /** Accepted for existing call sites; has no effect. */
  immediate?: boolean;
  /** Underlying element to render. Defaults to a div. */
  as?: RevealTagName;
  className?: string;
};

/**
 * Plain wrapper that renders its children visibly in the static HTML, so text
 * never depends on JavaScript hydrating to appear.
 */
export function Reveal({ as = 'div', className, children }: RevealProps) {
  const Tag = as as ElementType;
  return <Tag className={className}>{children}</Tag>;
}

export default Reveal;
