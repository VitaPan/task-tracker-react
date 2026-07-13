import type {
  ISODate,
  TodoItem,
  TrackedTask,
  TrackerState,
} from '../types/tracker';
import { createId } from '../utils/id';

export type TrackerAction =
  | { type: 'ADD_TASK'; payload: { title: string; color: string } }
  | { type: 'REMOVE_TASK'; payload: { taskId: string } }
  | { type: 'RENAME_TASK'; payload: { taskId: string; title: string } }
  | { type: 'SET_ACTIVE_TASK'; payload: { taskId: string } }
  | { type: 'SET_SELECTED_DATE'; payload: { date: ISODate } }
  | {
      type: 'TOGGLE_DAY';
      payload: { taskId: string; date: ISODate };
    }
  | {
      type: 'ADD_TODO';
      payload: { taskId: string; date: ISODate; text: string };
    }
  | {
      type: 'TOGGLE_TODO';
      payload: { taskId: string; date: ISODate; todoId: string };
    }
  | {
      type: 'REMOVE_TODO';
      payload: { taskId: string; date: ISODate; todoId: string };
    }
  | {
      type: 'UPDATE_NOTE';
      payload: { taskId: string; date: ISODate; note: string };
    };

function updateTask(
  state: TrackerState,
  taskId: string,
  updater: (task: TrackedTask) => TrackedTask,
): TrackerState {
  return {
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === taskId ? updater(task) : task,
    ),
  };
}

function ensureRecord(task: TrackedTask, date: ISODate) {
  return (
    task.records[date] ?? {
      date,
      completed: false,
      todos: [],
      note: '',
    }
  );
}

export function trackerReducer(
  state: TrackerState,
  action: TrackerAction,
): TrackerState {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask: TrackedTask = {
        id: createId(),
        title: action.payload.title.trim(),
        color: action.payload.color,
        createdAt: new Date().toISOString(),
        records: {},
      };

      return {
        ...state,
        tasks: [...state.tasks, newTask],
        activeTaskId: newTask.id,
      };
    }

    case 'REMOVE_TASK': {
      const tasks = state.tasks.filter(
        (task) => task.id !== action.payload.taskId,
      );

      return {
        ...state,
        tasks,
        activeTaskId:
          state.activeTaskId === action.payload.taskId
            ? tasks[0]?.id ?? null
            : state.activeTaskId,
      };
    }

    case 'RENAME_TASK':
      return updateTask(state, action.payload.taskId, (task) => ({
        ...task,
        title: action.payload.title.trim(),
      }));

    case 'SET_ACTIVE_TASK':
      return {
        ...state,
        activeTaskId: action.payload.taskId,
      };

    case 'SET_SELECTED_DATE':
      return {
        ...state,
        selectedDate: action.payload.date,
      };

    case 'TOGGLE_DAY':
      return updateTask(state, action.payload.taskId, (task) => {
        const record = ensureRecord(task, action.payload.date);

        return {
          ...task,
          records: {
            ...task.records,
            [action.payload.date]: {
              ...record,
              completed: !record.completed,
            },
          },
        };
      });

    case 'ADD_TODO':
      return updateTask(state, action.payload.taskId, (task) => {
        const record = ensureRecord(task, action.payload.date);
        const todo: TodoItem = {
          id: createId(),
          text: action.payload.text.trim(),
          completed: false,
          createdAt: new Date().toISOString(),
        };

        return {
          ...task,
          records: {
            ...task.records,
            [action.payload.date]: {
              ...record,
              todos: [...record.todos, todo],
            },
          },
        };
      });

    case 'TOGGLE_TODO':
      return updateTask(state, action.payload.taskId, (task) => {
        const record = ensureRecord(task, action.payload.date);

        return {
          ...task,
          records: {
            ...task.records,
            [action.payload.date]: {
              ...record,
              todos: record.todos.map((todo) =>
                todo.id === action.payload.todoId
                  ? { ...todo, completed: !todo.completed }
                  : todo,
              ),
            },
          },
        };
      });

    case 'REMOVE_TODO':
      return updateTask(state, action.payload.taskId, (task) => {
        const record = ensureRecord(task, action.payload.date);

        return {
          ...task,
          records: {
            ...task.records,
            [action.payload.date]: {
              ...record,
              todos: record.todos.filter(
                (todo) => todo.id !== action.payload.todoId,
              ),
            },
          },
        };
      });

    case 'UPDATE_NOTE':
      return updateTask(state, action.payload.taskId, (task) => {
        const record = ensureRecord(task, action.payload.date);

        return {
          ...task,
          records: {
            ...task.records,
            [action.payload.date]: {
              ...record,
              note: action.payload.note,
            },
          },
        };
      });

    default:
      return state;
  }
}
