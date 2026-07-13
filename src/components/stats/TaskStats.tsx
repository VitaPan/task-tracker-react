import { useMemo } from 'react';
import type { TrackedTask } from '../../types/tracker';
import { fromISODate, toISODate } from '../../utils/date';

interface TaskStatsProps {
  task: TrackedTask;
}

function calculateCurrentStreak(task: TrackedTask): number {
  let streak = 0;
  const cursor = new Date();

  while (true) {
    const record = task.records[toISODate(cursor)];

    if (!record?.completed) {
      break;
    }

    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function TaskStats({ task }: TaskStatsProps) {
  const stats = useMemo(() => {
    const records = Object.values(task.records);
    const completedDays = records.filter((record) => record.completed).length;
    const todos = records.flatMap((record) => record.todos);
    const completedTodos = todos.filter((todo) => todo.completed).length;

    const currentMonth = new Date();
    const completedThisMonth = records.filter((record) => {
      const date = fromISODate(record.date);

      return (
        record.completed &&
        date.getMonth() === currentMonth.getMonth() &&
        date.getFullYear() === currentMonth.getFullYear()
      );
    }).length;

    return {
      completedDays,
      completedThisMonth,
      completedTodos,
      todosCount: todos.length,
      streak: calculateCurrentStreak(task),
    };
  }, [task]);

  return (
    <section className="stats-grid" aria-label="Статистика задачи">
      <article className="stat-card">
        <span>Серия</span>
        <strong>{stats.streak}</strong>
        <small>дней подряд</small>
      </article>

      <article className="stat-card">
        <span>В этом месяце</span>
        <strong>{stats.completedThisMonth}</strong>
        <small>выполненных дней</small>
      </article>

      <article className="stat-card">
        <span>Всего отмечено</span>
        <strong>{stats.completedDays}</strong>
        <small>дней</small>
      </article>

      <article className="stat-card">
        <span>Todo выполнено</span>
        <strong>
          {stats.completedTodos}/{stats.todosCount}
        </strong>
        <small>за всё время</small>
      </article>
    </section>
  );
}
