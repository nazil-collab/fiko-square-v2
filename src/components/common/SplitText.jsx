import { useReveal } from '../../hooks/useScroll.js';
import { cx } from '../../utils/helpers.js';

/** A heading whose words rise into place one after another as it scrolls into view. */
export default function SplitText({ as: Tag = 'h2', text, className, delay = 0 }) {
  const [ref, shown] = useReveal(0.2);
  return (
    <Tag ref={ref} className={cx('split', shown && 'is-in', className)} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span className="w" key={i} aria-hidden="true">
          <span style={{ transitionDelay: `${delay + i * 75}ms` }}>{w}</span>
        </span>
      ))}
    </Tag>
  );
}
