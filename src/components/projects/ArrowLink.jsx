export default function ArrowLink({ children, ...props }) {
  return <a className="arrow-link" {...props}>
    <span className="arrow-label">
      <span aria-hidden="true">{children}</span>
      <span className="arrow-label-text">{children}</span>
    </span>
  </a>
}
