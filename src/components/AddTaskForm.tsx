import { useState, type FormEvent } from 'react';
import { useTracker } from '../store/useTracker';

const COLORS = ['#7c3aed', '#2563eb', '#059669', '#db2777', '#ea580c'];

export function AddTaskForm() {
  const { dispatch } = useTracker();
  const [title, setTitle] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      return;
    }

    dispatch({
      type: 'ADD_TASK',
      payload: {
        title: normalizedTitle,
        color,
      },
    });

    setTitle('');
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="task-title">
        Название новой задачи
      </label>

      <input
        id="task-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Новая задача или привычка"
        maxLength={60}
      />

      <div className="color-picker" aria-label="Цвет задачи">
        {COLORS.map((item) => (
          <button
            key={item}
            type="button"
            className={`color-picker__item ${
              color === item ? 'is-selected' : ''
            }`}
            style={{ backgroundColor: item }}
            aria-label={`Выбрать цвет ${item}`}
            onClick={() => setColor(item)}
          />
        ))}
      </div>

      <button className="button button--primary" type="submit">
        Добавить
      </button>
    </form>
  );
}
