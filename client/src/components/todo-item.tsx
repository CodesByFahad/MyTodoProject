import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Edit, Trash2, Check, X } from "lucide-react";
import { useUpdateTodo, useDeleteTodo } from "@/hooks/use-todos";
import { useToast } from "@/hooks/use-toast";
import type { Todo } from "@/types/todo";
import { formatDistanceToNow } from "date-fns";

interface TodoItemProps {
  todo: Todo;
  onDelete: (todo: Todo) => void;
}

export function TodoItem({ todo, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const updateTodo = useUpdateTodo();
  const { toast } = useToast();

  const handleToggleComplete = async () => {
    try {
      await updateTodo.mutateAsync({
        id: todo.id,
        data: { completed: !todo.completed }
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleStartEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  const handleSaveEdit = async () => {
    if (!editText.trim()) {
      toast({
        title: "Error",
        description: "Task text cannot be empty",
        variant: "destructive",
      });
      return;
    }

    try {
      await updateTodo.mutateAsync({
        id: todo.id,
        data: { text: editText.trim() }
      });
      setIsEditing(false);
      toast({
        title: "Success",
        description: "Task updated successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update task. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSaveEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  const formatCreatedAt = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return "Unknown time";
    }
  };

  return (
    <Card className="task-item transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <Checkbox
            checked={todo.completed}
            onCheckedChange={handleToggleComplete}
            disabled={updateTodo.isPending}
            data-testid={`checkbox-todo-${todo.id}`}
          />

          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div>
                <Input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full"
                  autoFocus
                  data-testid={`input-edit-todo-${todo.id}`}
                />
                <div className="flex gap-2 mt-2">
                  <Button
                    size="sm"
                    onClick={handleSaveEdit}
                    disabled={updateTodo.isPending}
                    data-testid={`button-save-todo-${todo.id}`}
                  >
                    <Check className="w-3 h-3 mr-1" />
                    Save
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={handleCancelEdit}
                    data-testid={`button-cancel-edit-todo-${todo.id}`}
                  >
                    <X className="w-3 h-3 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <p
                  className={`text-foreground font-medium truncate ${
                    todo.completed ? "line-through opacity-60" : ""
                  }`}
                  data-testid={`text-todo-${todo.id}`}
                >
                  {todo.text}
                </p>
                <p className="text-xs text-muted-foreground mt-1" data-testid={`time-todo-${todo.id}`}>
                  Created {formatCreatedAt(todo.createdAt)}
                </p>
              </div>
            )}
          </div>

          {!isEditing && (
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={handleStartEdit}
                className="w-8 h-8 p-0"
                data-testid={`button-edit-todo-${todo.id}`}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onDelete(todo)}
                className="w-8 h-8 p-0 text-muted-foreground hover:text-destructive"
                data-testid={`button-delete-todo-${todo.id}`}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
