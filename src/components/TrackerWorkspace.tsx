import { useState } from 'react';
import type { TrackedTask } from '../types/tracker';
import { Calendar } from './calendar/Calendar';
import { DayPanel } from './day/DayPanel';
import { TaskStats } from './stats/TaskStats';

interface TrackerWorkspaceProps {
  task: TrackedTask;
}

export function TrackerWorkspace({ task }: TrackerWorkspaceProps) {
  const [isDayPanelOpen, setIsDayPanelOpen] = useState(true);

  return (
    <section
      className="workspace"
      style={{ '--task-color': task.color } as React.CSSProperties}
    >
      <div className="workspace__main">
        <Calendar task={task} />
        <TaskStats task={task} />
      </div>

      <aside className={`day-card ${isDayPanelOpen ? 'is-open' : ''}`}>
        <button
          className="day-card__toggle"
          type="button"
          onClick={() => setIsDayPanelOpen((value) => !value)}
          aria-expanded={isDayPanelOpen}
        >
          <span>План на выбранный день</span>
          <span className="day-card__chevron">⌄</span>
        </button>

        {isDayPanelOpen && <DayPanel task={task} />}
      </aside>
    </section>
  );
}
