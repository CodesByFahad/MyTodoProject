export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface CreateTodoData {
  text: string;
  completed?: boolean;
}

export interface UpdateTodoData {
  text?: string;
  completed?: boolean;
}

export type TodoFilter = 'all' | 'active' | 'completed';
