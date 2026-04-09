export type TaskStatus = "Todo" | "In-progress" | "Done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
}

export interface TaskFormData extends Omit<Task, "id" | "status"> {
  status: TaskStatus | "";
}
