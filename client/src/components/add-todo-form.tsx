import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { useCreateTodo } from "@/hooks/use-todos";
import { useToast } from "@/hooks/use-toast";

export function AddTodoForm() {
  const [text, setText] = useState("");
  const createTodo = useCreateTodo();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim()) {
      toast({
        title: "Error",
        description: "Please enter a task description",
        variant: "destructive",
      });
      return;
    }

    try {
      await createTodo.mutateAsync({ text: text.trim() });
      setText("");
      toast({
        title: "Success",
        description: "Task added successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add task. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="shadow-sm">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Add a new task..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={createTodo.isPending}
              className="px-4 py-3"
              data-testid="input-new-task"
            />
          </div>
          <Button
            type="submit"
            disabled={createTodo.isPending}
            className="px-6 py-3 flex items-center gap-2 font-medium"
            data-testid="button-add-task"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
