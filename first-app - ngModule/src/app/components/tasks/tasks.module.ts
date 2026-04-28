import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { TaskComponent } from '../task/task';
import { TasksComponent } from './tasks';
import { NewTaskComponent } from '../new-task/new-task';

@NgModule({
  declarations: [TasksComponent, TaskComponent, NewTaskComponent],
  exports: [TasksComponent],
  imports: [CommonModule, FormsModule]
})
export class TasksModule {}
