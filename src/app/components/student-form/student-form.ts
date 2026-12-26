import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit, OnDestroy {

  student = {
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  isEditMode = false;
  editId = 0;

  // Success Notification
  successMessage = '';

  private subscription!: Subscription;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.subscription = this.studentService.selectedStudent$.subscribe(student => {

      if (student) {
        this.editStudent(student);
      }

    });

  }

  addStudent(): void {

    if (this.isEditMode) {

      const updatedStudent: Student = {
        id: this.editId,
        ...this.student
      };

      this.studentService.updateStudent(updatedStudent);

      this.showMessage('Student updated successfully!');

    } else {

      this.studentService.addStudent(this.student);

      this.showMessage('Student added successfully!');

    }

    this.clearForm();

  }

  editStudent(student: Student): void {

    this.student = {
      fullName: student.fullName,
      email: student.email,
      course: student.course,
      age: student.age
    };

    this.editId = student.id;
    this.isEditMode = true;

    this.cdr.detectChanges();

  }

  clearForm(): void {

    this.student = {
      fullName: '',
      email: '',
      course: '',
      age: 0
    };

    this.editId = 0;
    this.isEditMode = false;

    this.studentService.selectStudent(null);

  }

  // Display Success Message
  showMessage(message: string): void {

  this.successMessage = message;

  this.cdr.detectChanges();

  setTimeout(() => {
    this.successMessage = '';
    this.cdr.detectChanges();
  }, 3000);

}

  ngOnDestroy(): void {

    this.subscription?.unsubscribe();

  }

}