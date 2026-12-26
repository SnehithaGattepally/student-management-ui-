import { Component } from '@angular/core';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentList, StudentForm],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}