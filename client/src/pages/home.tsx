import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckSquare } from "lucide-react";
import { AddTodoForm } from "@/components/add-todo-form";
import { TodoStats } from "@/components/todo-stats";
import { TodoList } from "@/components/todo-list";
import { useTodos } from "@/hooks/use-todos";
import type { TodoFilter } from "@/types/todo";

export default function Home() {
  const [filter, setFilter] = useState<TodoFilter>('all');
  const { data: todos = [] } = useTodos();

  const filterButtons = [
    { key: 'all' as TodoFilter, label: 'All Tasks' },
    { key: 'active' as TodoFilter, label: 'Active' },
    { key: 'completed' as TodoFilter, label: 'Completed' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <CheckSquare className="text-primary-foreground text-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Todo List made by Fahad</h1>
              <p className="text-muted-foreground text-sm">Organize your tasks efficiently</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <AddTodoForm />

        <TodoStats todos={todos} />

        {/* Filter Tabs */}
        <Card className="p-1 mb-6 inline-flex">
          <CardContent className="p-0 flex">
            {filterButtons.map((button) => (
              <Button
                key={button.key}
                variant={filter === button.key ? "default" : "ghost"}
                size="sm"
                onClick={() => setFilter(button.key)}
                className="px-4 py-2 text-sm font-medium"
                data-testid={`filter-${button.key}`}
              >
                {button.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        <TodoList filter={filter} />
      </main>
    </div>
  );
}
