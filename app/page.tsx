"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // Obtener tareas desde el backend (GET)
  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then(setTasks);
  }, []);

  // Agregar una nueva tarea (POST)
  async function addTask() {
    if (!newTask.trim()) return;

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    });

    const task = await res.json();
    setTasks([...tasks, task]);
    setNewTask("");
  }

  // Marcar tarea como completada (PUT)
  async function toggleTask(id: string, completed: boolean) {
    await fetch(`/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });
    setTasks(tasks.map(t => t.id === id ? { ...t, completed } : t));
  }

  return (
    <main className="max-w-md mx-auto mt-10">
      <Card>
        <CardContent className="p-4">
          <h1 className="text-2xl font-semibold mb-4 text-center">Lista de tareas</h1>

          <div className="flex gap-2 mb-4">
            <Input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Nueva tarea..."
            />
            <Button onClick={addTask}>Agregar</Button>
          </div>

          {tasks.map((task) => (
            <div key={task.id} className="flex items-center gap-2 mb-2">
              <Checkbox
                checked={task.completed}
                onCheckedChange={(checked) =>
                  toggleTask(task.id, Boolean(checked))
                }
              />
              <span
                className={`${
                  task.completed ? "line-through text-gray-500" : ""
                }`}
              >
                {task.title}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </main>
  );
}
