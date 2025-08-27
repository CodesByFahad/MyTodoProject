import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDeleteTodo } from "@/hooks/use-todos";
import { useToast } from "@/hooks/use-toast";

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  todoId: string | null;
  todoText: string;
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  todoId,
  todoText,
}: DeleteConfirmationModalProps) {
  const deleteTodo = useDeleteTodo();
  const { toast } = useToast();

  const handleConfirmDelete = async () => {
    if (!todoId) return;

    try {
      await deleteTodo.mutateAsync(todoId);
      onClose();
      toast({
        title: "Success",
        description: "Task deleted successfully!",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete task. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Task</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete "{todoText}"? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirmDelete}
            disabled={deleteTodo.isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            data-testid="button-confirm-delete"
          >
            Delete Task
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
