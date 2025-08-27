import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTodoSchema, updateTodoSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all todos
  app.get("/api/todos", async (req, res) => {
    try {
      const todos = await storage.getAllTodos();
      res.json(todos);
    } catch (error) {
      console.error("Error fetching todos:", error);
      res.status(500).json({ message: "Failed to fetch todos" });
    }
  });

  // Create a new todo
  app.post("/api/todos", async (req, res) => {
    try {
      const validatedData = insertTodoSchema.parse(req.body);
      const newTodo = await storage.createTodo(validatedData);
      res.status(201).json(newTodo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid todo data", errors: error.errors });
        return;
      }
      console.error("Error creating todo:", error);
      res.status(500).json({ message: "Failed to create todo" });
    }
  });

  // Update a todo
  app.put("/api/todos/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateTodoSchema.parse(req.body);
      const updatedTodo = await storage.updateTodo(id, validatedData);
      
      if (!updatedTodo) {
        res.status(404).json({ message: "Todo not found" });
        return;
      }
      
      res.json(updatedTodo);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid todo data", errors: error.errors });
        return;
      }
      console.error("Error updating todo:", error);
      res.status(500).json({ message: "Failed to update todo" });
    }
  });

  // Delete a todo
  app.delete("/api/todos/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTodo(id);
      
      if (!deleted) {
        res.status(404).json({ message: "Todo not found" });
        return;
      }
      
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting todo:", error);
      res.status(500).json({ message: "Failed to delete todo" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
