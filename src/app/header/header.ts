import { Component, inject } from '@angular/core';
import { TaskService } from '../services/task';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  title = 'Task Manager';

  canDelete = false;

  // Injection du service
  taskService = inject(TaskService);

  rename() {
    this.title = 'Mes taches';
  }

  delete() {
    this.title = '';
  }
}