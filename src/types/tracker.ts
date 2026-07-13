export type ISODate = `${number}-${number}-${number}`;

export interface TodoItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface DayRecord {
  date: ISODate;
  completed: boolean;
  todos: TodoItem[];
  note: string;
}

export interface TrackedTask {
  id: string;
  title: string;
  color: string;
  createdAt: string;
  records: Record<string, DayRecord>;
}

export interface TrackerState {
  tasks: TrackedTask[];
  activeTaskId: string | null;
  selectedDate: ISODate;
}
