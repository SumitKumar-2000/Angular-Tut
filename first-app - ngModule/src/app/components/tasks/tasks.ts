import { Component, Input, inject } from '@angular/core';
import { TaskComponent } from '../task/task';
import { Task, type NewTaskData } from '../task/task.modal';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
  standalone: false,
})
export class TasksComponent {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) userId!: string;
  isAddingTask = false;
  private tasksService = inject(TasksService);

  get filteredTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  // onCompleteTask(taskId: string) {
  //   this.tasksService.onRemovingTask(taskId);
  // } // added in task component using injection

  onAddingTask() {
    this.isAddingTask = true;
  }

  onCancelTask() {
    this.isAddingTask = false;
  }

  // not needed - submit action is done using service
  // onSubmitTask(task: NewTaskData) {
  //   this.tasks.unshift({ ...task, userId: this.userId, id: Date.now().toString() });
  //   this.onCancelTask();
  // }
}
