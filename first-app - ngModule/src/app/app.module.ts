import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { UiModule } from './components/ui/ui.module';
import { UserComponent } from './components/user/user';
import { HeaderComponent } from './components/header/header';
import { TasksModule } from './components/tasks/tasks.module';

@NgModule({
  declarations: [App, UserComponent, HeaderComponent],
  bootstrap: [App],
  imports: [BrowserModule, FormsModule, UiModule, TasksModule],
})
export class AppModule {}
