export default function CategoryBadge({ name, visible, position }) {
  return <span className="carousel-label" aria-hidden={!visible} data-position={position}>
    {name}
  </span>
}
