import { useState, type FormEvent } from 'react';
import { useTracker } from '../../store/useTracker';
import type { ISODate, TodoItem } from '../../types/tracker';

interface TodoListProps {
  taskId: string;
  date: ISODate;
  todos: TodoItem[];
}

export function TodoList({ taskId, date, todos }: TodoListProps) {
  const { dispatch } = useTracker();
  const [text, setText] = useState('');

  function addTodo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedText = text.trim();

    if (!normalizedText) {
      return;
    }

    dispatch({
      type: 'ADD_TODO',
      payload: {
        taskId,
        date,
        text: normalizedText,
      },
    });

    setText('');
  }

  return (
    <section className="todo-section">
      <div className="section-heading">
        <div>
          <h3>Todo на день</h3>
          <p>
            Выполнено {todos.filter((todo) => todo.completed).length} из{' '}
            {todos.length}
          </p>
        </div>
      </div>

      <form className="todo-form" onSubmit={addTodo}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={140}
          placeholder="Например: пройти один урок"
          aria-label="Новая задача на день"
        />

        <button className="button button--primary" type="submit">
          Добавить
        </button>
      </form>

      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="todo-list__empty">На этот день задач пока нет.</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? 'is-completed' : ''}`}
            >
              <label>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() =>
                    dispatch({
                      type: 'TOGGLE_TODO',
                      payload: {
                        taskId,
                        date,
                        todoId: todo.id,
                      },
                    })
                  }
                />
                <span className="todo-item__checkbox">✓</span>
                <span className="todo-item__text">{todo.text}</span>
              </label>

              <button
                className="icon-button icon-button--danger"
                type="button"
                aria-label={`Удалить ${todo.text}`}
                onClick={() =>
                  dispatch({
                    type: 'REMOVE_TODO',
                    payload: {
                      taskId,
                      date,
                      todoId: todo.id,
                    },
                  })
                }
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
