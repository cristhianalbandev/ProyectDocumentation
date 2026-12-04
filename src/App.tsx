import { useMemo, useState } from 'react';
import { ProjectDetail } from './components/ProjectDetail';
import { Sidebar, type CategoryFilter } from './components/Sidebar';
import { PROJECTS } from './data/projects';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedTech, setSelectedTech] = useState('all');
  const [selectedId, setSelectedId] = useState<string | null>(
    PROJECTS[0]?.id ?? null,
  );

  const availableTechs = useMemo(() => {
    const techSet = new Set<string>();
    for (const project of PROJECTS) {
      for (const tech of project.stack) {
        techSet.add(tech);
      }
    }
    return Array.from(techSet).sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      if (categoryFilter !== 'all' && project.category !== categoryFilter) {
        return false;
      }

      if (selectedTech !== 'all' && !project.stack.includes(selectedTech)) {
        return false;
      }

      if (!query) {
        return true;
      }

      const searchable = [
        project.title,
        project.tagline,
        project.domain,
        project.role,
        project.summary,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [categoryFilter, searchQuery, selectedTech]);

  const activeProject = useMemo(() => {
    if (filteredProjects.length === 0) {
      return null;
    }

    return (
      filteredProjects.find((project) => project.id === selectedId) ??
      filteredProjects[0]
    );
  }, [filteredProjects, selectedId]);

  return (
    <div className="app-shell">
      <Sidebar
        projects={filteredProjects}
        selectedId={activeProject?.id ?? null}
        searchQuery={searchQuery}
        categoryFilter={categoryFilter}
        selectedTech={selectedTech}
        availableTechs={availableTechs}
        onSelectProject={setSelectedId}
        onSearchChange={setSearchQuery}
        onCategoryChange={setCategoryFilter}
        onTechChange={setSelectedTech}
      />

      <main className="main-content">
        <ProjectDetail project={activeProject} />
      </main>
    </div>
  );
}

export default App;
