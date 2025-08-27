import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ClipboardList, RefreshCw } from "lucide-react";
import { useTodos } from "@/hooks/use-todos";
import { TodoItem } from "./todo-item";
import { DeleteConfirmationModal } from "./delete-confirmation-modal";
import type { Todo, TodoFilter } from "@/types/todo";

interface TodoListProps {
  filter: TodoFilter;
}

export function TodoList({ filter }: TodoListProps) {
  const { data: todos, isLoading, error, refetch } = useTodos();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<{ id: string; text: string } | null>(null);

  const handleDeleteClick = (todo: Todo) => {
    setTodoToDelete({ id: todo.id, text: todo.text });
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setDeleteModalOpen(false);
    setTodoToDelete(null);
  };

  const filteredTodos = todos?.filter((todo) => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  }) || [];

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="w-5 h-5" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/4" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="w-8 h-8" />
                  <Skeleton className="w-8 h-8" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card className="border-destructive/20 bg-destructive/10">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-destructive/20 rounded-full flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-destructive" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-destructive">Error loading tasks</h3>
              <p className="text-sm text-destructive/80">
                Failed to fetch tasks from server. Please try again.
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => refetch()}
              data-testid="button-retry-fetch"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <ClipboardList className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-medium text-foreground mb-2">
            {filter === 'all' ? 'No tasks yet' : `No ${filter} tasks`}
          </h3>
          <p className="text-muted-foreground">
            {filter === 'all' 
              ? 'Get started by adding your first task above'
              : `You have no ${filter} tasks at the moment`
            }
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="space-y-3" data-testid="todo-list">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={handleDeleteClick}
          />
        ))}
      </div>

      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={handleCloseDeleteModal}
        todoId={todoToDelete?.id || null}
        todoText={todoToDelete?.text || ""}
      />
    </>
  );
}
