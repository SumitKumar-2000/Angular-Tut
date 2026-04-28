import { Component, EventEmitter, inject, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type NewTaskData } from '../task/task.modal';
import { TasksService } from '../tasks/tasks.service';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.html',
  styleUrl: './new-task.scss',
  standalone: false,
})
export class NewTaskComponent {
  @Input({ required: true }) isAddingTask!: boolean;
  @Input({ required: true }) userId!: string;
  @Output() taskCloseEmitter = new EventEmitter<void>();
  // @Output() submitEmitter = new EventEmitter<NewTaskData>();

  private taskServices = inject(TasksService);

  // without using signal
  title = '';
  summary = '';
  dueDate = '';

  // using signal
  // title = signal('');
  // summary = signal('');
  // dueDate = signal('');

  closeTask() {
    this.taskCloseEmitter.emit();
  }

  onSubmit() {
    // this.submitEmitter.emit({
    //   title: this.title,
    //   summary: this.summary,
    //   dueDate: this.dueDate,
    // });

    this.taskServices.onAddingTask(
      {
        title: this.title,
        summary: this.summary,
        dueDate: this.dueDate,
      },
      this.userId,
    );

    this.closeTask();
  }
}
