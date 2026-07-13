import type { TrackedTask } from '../../types/tracker';
import { formatLongDate } from '../../utils/date';
import { useTracker } from '../../store/useTracker';
import { TodoList } from './TodoList';

interface DayPanelProps {
  task: TrackedTask;
}

export function DayPanel({ task }: DayPanelProps) {
  const { state, dispatch } = useTracker();
  const record = task.records[state.selectedDate];

  return (
    <div className="day-panel">
      <div className="day-panel__header">
        <div>
          <span className="eyebrow">Выбранная дата</span>
          <h2>{formatLongDate(state.selectedDate)}</h2>
        </div>

        <button
          type="button"
          className={`button ${
            record?.completed ? 'button--success' : 'button--primary'
          }`}
          onClick={() =>
            dispatch({
              type: 'TOGGLE_DAY',
              payload: {
                taskId: task.id,
                date: state.selectedDate,
              },
            })
          }
        >
          {record?.completed ? '✓ День выполнен' : 'Отметить выполнение'}
        </button>
      </div>

      <TodoList
        taskId={task.id}
        date={state.selectedDate}
        todos={record?.todos ?? []}
      />

      <label className="note-field">
        <span>Заметка за день</span>
        <textarea
          value={record?.note ?? ''}
          placeholder="Что получилось, что было сложно, что продолжить завтра..."
          maxLength={800}
          onChange={(event) =>
            dispatch({
              type: 'UPDATE_NOTE',
              payload: {
                taskId: task.id,
                date: state.selectedDate,
                note: event.target.value,
              },
            })
          }
        />
      </label>
    </div>
  );
}
