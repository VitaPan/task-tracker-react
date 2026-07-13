import { AddTaskForm } from './components/AddTaskForm';
import { AppHeader } from './components/AppHeader';
import { EmptyState } from './components/EmptyState';
import { TaskTabs } from './components/TaskTabs';
import { TrackerWorkspace } from './components/TrackerWorkspace';
import { useTracker } from './store/useTracker';

export function App() {
  const { state } = useTracker();
  const activeTask = state.tasks.find((task) => task.id === state.activeTaskId);

  return (
    <div className="app-shell">
      <AppHeader />

      <main className="app-container">
        <section className="toolbar-card" aria-label="Управление задачами">
          <TaskTabs />
          <AddTaskForm />
        </section>

        {activeTask ? (
          <TrackerWorkspace task={activeTask} />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}
