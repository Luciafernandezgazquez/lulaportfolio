import { useText } from '../../i18n/index.js'
import { projects } from '../../data/projects.js'
import CategoryBadge from './CategoryBadge.jsx'

const labels = [...new Set(projects.flatMap(project => project.categories))]

export default function ProjectCategoryLabels({ categories }) {
  const t = useText()
  return <div className="carousel-labels" role="group" aria-label={t.projectsPage.categoriesLabel}>
    {labels.map(name => {
      const index = categories.indexOf(name)
      const paired = categories.length === 2 && index >= 0
      return <CategoryBadge key={name} name={name} visible={index >= 0}
        position={paired ? ['left', 'right'][index] : undefined} />
    })}
  </div>
}
