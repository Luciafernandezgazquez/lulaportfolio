import { useText } from '../../i18n/index.js'
// name is the English category key; the pill shows it in the current language.
export default function CategoryBadge({ name, visible, position }) {
  const categories = useText().categories
  return <span className="carousel-label" aria-hidden={!visible} data-position={position}>
    {categories[name] ?? name}
  </span>
}
