
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit, OnDestroy {

  students: Student[] = [];
  allStudents: Student[] = [];

  searchText = '';

  totalStudents = 0;
  totalCourses = 0;

  latestStudent: Student | null = null;

  successMessage = '';

  // Delete Popup
  showDeletePopup = false;
  studentToDeleteId: number | null = null;

  // Edit Popup
  showEditPopup = false;
  editingStudentId = 0;

  editStudentData = {
    fullName: '',
    email: '',
    course: '',
    age: 0
  };

  private subscription!: Subscription;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.subscription = this.studentService.students$.subscribe(data => {

      this.allStudents = data;

      // Total Students
      this.totalStudents = data.length;

      // Total Courses
      this.totalCourses = new Set(
        data.map(student => student.course.trim().toLowerCase())
      ).size;

      // Recently Added Student
      this.latestStudent = data.length > 0
        ? data.reduce((latest, current) =>
            current.id > latest.id ? current : latest
          )
        : null;

      this.searchStudent();

      this.cdr.detectChanges();
    });
  }

  // SEARCH STUDENT
  searchStudent(): void {

    const search = this.searchText.trim().toLowerCase();

    this.students = this.allStudents.filter(student =>
      student.fullName.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search) ||
      student.course.toLowerCase().includes(search)
    );
  }

  // OPEN EDIT POPUP
  openEditPopup(student: Student): void {

    this.editingStudentId = student.id;

    this.editStudentData = {
      fullName: student.fullName,
      email: student.email,
      course: student.course,
      age: student.age
    };

    this.showEditPopup = true;
  }

  // UPDATE STUDENT
  updateStudent(): void {

    const updatedStudent: Student = {
      id: this.editingStudentId,
      ...this.editStudentData
    };

    this.studentService.updateStudent(updatedStudent);

    this.showEditPopup = false;

    this.successMessage = 'Student updated successfully!';

    this.cdr.detectChanges();

    setTimeout(() => {
      this.successMessage = '';
      this.cdr.detectChanges();
    }, 3000);
  }

  // CLOSE EDIT POPUP
  closeEditPopup(): void {
    this.showEditPopup = false;
  }

  // OPEN DELETE POPUP
  requestDelete(id: number): void {

    this.studentToDeleteId = id;

    this.showDeletePopup = true;
  }

  // CONFIRM DELETE
  confirmDelete(): void {

    if (this.studentToDeleteId !== null) {

      this.studentService.deleteStudent(this.studentToDeleteId);

      this.successMessage = 'Student deleted successfully!';

      this.showDeletePopup = false;

      this.studentToDeleteId = null;

      this.cdr.detectChanges();

      setTimeout(() => {
        this.successMessage = '';
        this.cdr.detectChanges();
      }, 3000);
    }
  }

  // CANCEL DELETE
  cancelDelete(): void {

    this.showDeletePopup = false;

    this.studentToDeleteId = null;
  }

  // DESTROY SUBSCRIPTION
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}
