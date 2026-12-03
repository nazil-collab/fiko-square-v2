import { useReveal } from '../../hooks/useScroll.js';
import { cx } from '../../utils/helpers.js';

/** Fades and lifts its children into place when they scroll into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, variant = 'up', className, children, style, ...rest }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      className={cx('reveal', `reveal-${variant}`, shown && 'is-in', className)}
      style={{ ...style, transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
