import { useState } from 'react';
import { useTracker } from '../store/useTracker';

export function TaskTabs() {
  const { state, dispatch } = useTracker();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState('');

  function startEditing(taskId: string, title: string) {
    setEditingId(taskId);
    setDraftTitle(title);
  }

  function saveTitle(taskId: string) {
    const title = draftTitle.trim();

    if (title) {
      dispatch({
        type: 'RENAME_TASK',
        payload: { taskId, title },
      });
    }

    setEditingId(null);
  }

  function removeTask(taskId: string, title: string) {
    const shouldRemove = window.confirm(`Удалить задачу «${title}»?`);

    if (shouldRemove) {
      dispatch({
        type: 'REMOVE_TASK',
        payload: { taskId },
      });
    }
  }

  return (
    <div className="task-tabs" role="tablist" aria-label="Задачи">
      {state.tasks.map((task) => {
        const isActive = task.id === state.activeTaskId;

        return (
          <div
            key={task.id}
            className={`task-tab ${isActive ? 'is-active' : ''}`}
            style={{ '--task-color': task.color } as React.CSSProperties}
          >
            {editingId === task.id ? (
              <input
                className="task-tab__edit"
                value={draftTitle}
                autoFocus
                maxLength={60}
                onChange={(event) => setDraftTitle(event.target.value)}
                onBlur={() => saveTitle(task.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    saveTitle(task.id);
                  }

                  if (event.key === 'Escape') {
                    setEditingId(null);
                  }
                }}
              />
            ) : (
              <button
                className="task-tab__main"
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() =>
                  dispatch({
                    type: 'SET_ACTIVE_TASK',
                    payload: { taskId: task.id },
                  })
                }
                onDoubleClick={() => startEditing(task.id, task.title)}
              >
                <span className="task-tab__dot" />
                <span>{task.title}</span>
              </button>
            )}

            <button
              className="icon-button"
              type="button"
              title="Переименовать"
              aria-label={`Переименовать ${task.title}`}
              onClick={() => startEditing(task.id, task.title)}
            >
              ✎
            </button>

            <button
              className="icon-button icon-button--danger"
              type="button"
              title="Удалить"
              aria-label={`Удалить ${task.title}`}
              onClick={() => removeTask(task.id, task.title)}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
