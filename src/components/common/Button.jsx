import { cx } from '../../utils/helpers.js';

const Arrow = () => (
  <svg className="btn-arrow" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Button({ href, variant = 'primary', arrow = true, className, children, ...rest }) {
  const cls = cx('btn', `btn-${variant}`, className);
  const inner = (
    <>
      <span className="btn-label">{children}</span>
      {arrow && <Arrow />}
    </>
  );
  return href ? (
    <a className={cls} href={href} {...rest}>
      {inner}
    </a>
  ) : (
    <button className={cls} type="button" {...rest}>
      {inner}
    </button>
  );
}
