import { Injectable } from '@angular/core';
import { NewTaskData, type Task } from '../task/task.modal';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks: Task[] = [];

  constructor() {
    const tasks = localStorage.getItem('tasks');

    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((task: Task) => task.userId === userId);
  }

  onAddingTask(task: NewTaskData, userId: string) {
    this.tasks.unshift({ ...task, userId: userId, id: Date.now().toString() });
    this.saveTasks();
  }

  onRemovingTask(taskId: string) {
    this.tasks = this.tasks.filter((task: Task) => task.id !== taskId);
    this.saveTasks();
  }
}
