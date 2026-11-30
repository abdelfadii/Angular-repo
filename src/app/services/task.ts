import { Injectable, signal, computed } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  // Liste des tâches
  tasks = signal<Task[]>([
    { id: 1, title: 'Apprendre Angular', completed: false },
    { id: 2, title: 'Apprendre TypeScript', completed: true },
    { id: 3, title: 'Comprendre les Signals', completed: false }
  ]);

  private nextId = 4;

  // Nombre total des tâches
  totalTasks = computed(() => this.tasks().length);

  // Nombre des tâches terminées
  completedCount = computed(() =>
    this.tasks().filter(task => task.completed).length
  );

  // Nombre des tâches restantes
  remainingCount = computed(() =>
    this.tasks().filter(task => !task.completed).length
  );

  // Ajouter une tâche
  addTask(title: string): void {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) return;

    const newTask: Task = {
      id: this.nextId++,
      title: trimmedTitle,
      completed: false
    };

    this.tasks.update(tasks => [...tasks, newTask]);
  }

  // Changer le statut d'une tâche
  markCompleted(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Réinitialiser les tâches
  resetTasks(): void {
    this.tasks.set([
      { id: 1, title: 'Apprendre Angular', completed: false },
      { id: 2, title: 'Apprendre TypeScript', completed: false },
      { id: 3, title: 'Comprendre les Signals', completed: false }
    ]);
  }
}