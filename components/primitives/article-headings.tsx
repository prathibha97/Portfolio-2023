import { Children, isValidElement, type ComponentProps, type ReactNode } from 'react';

function textContent(children: ReactNode): string {
  return Children.toArray(children).map(child => {
    if (typeof child === 'string' || typeof child === 'number') return String(child);
    if (isValidElement<{ children?: ReactNode }>(child)) return textContent(child.props.children);
    return '';
  }).join('');
}

const headingId = (children: ReactNode) => textContent(children).toLowerCase()
  .replace(/[^\w\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();

export function ArticleH2({ children, id, ...props }: ComponentProps<'h2'>) {
  return <h2 {...props} id={id ?? headingId(children)} className="scroll-mt-24">{children}</h2>;
}
export function ArticleH3({ children, id, ...props }: ComponentProps<'h3'>) {
  return <h3 {...props} id={id ?? headingId(children)} className="scroll-mt-24">{children}</h3>;
}
