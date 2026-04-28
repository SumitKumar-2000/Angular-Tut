import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { type Task } from './task.modal';
import { Card } from "../ui/card/card";
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks/tasks.service';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class TaskComponent {
  @Input({required: true}) task!: Task
  // @Output() complete = new EventEmitter<string>();
  private tasksService = inject(TasksService);

  onCompleteTask(){
    this.tasksService.onRemovingTask(this.task.id);
  }
}
