import type { ProjectCategory, ProjectDoc } from '../types/project';
import { ProjectCard } from './ProjectCard';

export type CategoryFilter = 'all' | ProjectCategory;

interface SidebarProps {
  projects: ProjectDoc[];
  selectedId: string | null;
  searchQuery: string;
  categoryFilter: CategoryFilter;
  selectedTech: string;
  availableTechs: string[];
  onSelectProject: (id: string) => void;
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: CategoryFilter) => void;
  onTechChange: (tech: string) => void;
}

const CATEGORY_OPTIONS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'professional', label: 'Professional' },
  { value: 'personal', label: 'Personal' },
];

export function Sidebar({
  projects,
  selectedId,
  searchQuery,
  categoryFilter,
  selectedTech,
  availableTechs,
  onSelectProject,
  onSearchChange,
  onCategoryChange,
  onTechChange,
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Project navigation and filters">
      <div className="sidebar__brand">
        <span className="sidebar__eyebrow">Knowledge Base</span>
        <h2 className="sidebar__heading">Project Docs</h2>
        <p className="sidebar__subtitle">
          Centralized architecture &amp; engineering notes. Safe for public
          sharing.
        </p>
      </div>

      <div className="sidebar__controls">
        <label className="sr-only" htmlFor="project-search">
          Search projects
        </label>
        <input
          id="project-search"
          type="search"
          className="search-input"
          placeholder="Search title, domain, stack..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <div className="filter-tabs" role="group" aria-label="Category filter">
          {CATEGORY_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-tab ${
                categoryFilter === option.value ? 'filter-tab--active' : ''
              }`}
              onClick={() => onCategoryChange(option.value)}
              aria-pressed={categoryFilter === option.value}
            >
              {option.label}
            </button>
          ))}
        </div>

        <label className="sr-only" htmlFor="tech-filter">
          Filter by technology
        </label>
        <select
          id="tech-filter"
          className="tech-select"
          value={selectedTech}
          onChange={(e) => onTechChange(e.target.value)}
        >
          <option value="all">All technologies</option>
          {availableTechs.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
      </div>

      <div className="sidebar__count">
        Showing {projects.length}{' '}
        {projects.length === 1 ? 'project' : 'projects'}
      </div>

      <div className="sidebar__list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isSelected={project.id === selectedId}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </aside>
  );
}
