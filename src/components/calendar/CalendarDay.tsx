import { useTracker } from '../../store/useTracker';
import type { DayRecord } from '../../types/tracker';
import { toISODate } from '../../utils/date';

interface CalendarDayProps {
  date: Date;
  taskId: string;
  record?: DayRecord;
  isToday: boolean;
  isOutsideMonth: boolean;
}

export function CalendarDay({
  date,
  taskId,
  record,
  isToday,
  isOutsideMonth,
}: CalendarDayProps) {
  const { state, dispatch } = useTracker();
  const isoDate = toISODate(date);
  const isSelected = state.selectedDate === isoDate;
  const completedTodos =
    record?.todos.filter((todo) => todo.completed).length ?? 0;
  const todoCount = record?.todos.length ?? 0;

  return (
    <button
      type="button"
      className={[
        'calendar-day',
        isToday ? 'is-today' : '',
        isOutsideMonth ? 'is-outside' : '',
        isSelected ? 'is-selected' : '',
        record?.completed ? 'is-completed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() =>
        dispatch({
          type: 'SET_SELECTED_DATE',
          payload: { date: isoDate },
        })
      }
      onDoubleClick={() =>
        dispatch({
          type: 'TOGGLE_DAY',
          payload: { taskId, date: isoDate },
        })
      }
      aria-pressed={isSelected}
      title="Один клик — открыть день, двойной — отметить выполнение"
    >
      <span className="calendar-day__number">{date.getDate()}</span>

      {record?.completed && (
        <span className="calendar-day__check" aria-label="Выполнено">
          ✓
        </span>
      )}

      {todoCount > 0 && (
        <span className="calendar-day__todos">
          {completedTodos}/{todoCount}
        </span>
      )}
    </button>
  );
}
