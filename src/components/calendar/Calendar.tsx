import { useMemo, useState } from 'react';
import type { TrackedTask } from '../../types/tracker';
import {
  getMonthGrid,
  isSameDate,
  MONTHS,
  shiftMonth,
  toISODate,
  WEEK_DAYS,
} from '../../utils/date';
import { CalendarDay } from './CalendarDay';

interface CalendarProps {
  task: TrackedTask;
}

export function Calendar({ task }: CalendarProps) {
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  );

  const days = useMemo(
    () =>
      getMonthGrid(
        visibleMonth.getFullYear(),
        visibleMonth.getMonth(),
      ),
    [visibleMonth],
  );

  const today = new Date();

  return (
    <section className="calendar-card">
      <div className="calendar-header">
        <div>
          <span className="eyebrow">Календарь активности</span>
          <h2>
            {MONTHS[visibleMonth.getMonth()]} {visibleMonth.getFullYear()}
          </h2>
        </div>

        <div className="calendar-header__actions">
          <button
            className="icon-button icon-button--bordered"
            type="button"
            aria-label="Предыдущий месяц"
            onClick={() =>
              setVisibleMonth((current) => shiftMonth(current, -1))
            }
          >
            ←
          </button>

          <button
            className="button button--ghost"
            type="button"
            onClick={() =>
              setVisibleMonth(
                new Date(today.getFullYear(), today.getMonth(), 1),
              )
            }
          >
            Сегодня
          </button>

          <button
            className="icon-button icon-button--bordered"
            type="button"
            aria-label="Следующий месяц"
            onClick={() =>
              setVisibleMonth((current) => shiftMonth(current, 1))
            }
          >
            →
          </button>
        </div>
      </div>

      <div className="calendar-grid calendar-grid--head">
        {WEEK_DAYS.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((day) => {
          const isoDate = toISODate(day);

          return (
            <CalendarDay
              key={isoDate}
              date={day}
              isToday={isSameDate(day, today)}
              isOutsideMonth={day.getMonth() !== visibleMonth.getMonth()}
              record={task.records[isoDate]}
              taskId={task.id}
            />
          );
        })}
      </div>
    </section>
  );
}
