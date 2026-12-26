import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = this.loadStudents();

  private nextId = this.getNextId();

  // Student List Observable
  private studentSubject = new BehaviorSubject<Student[]>(this.students);
  students$ = this.studentSubject.asObservable();

  // Selected Student Observable
  private selectedStudentSubject =
    new BehaviorSubject<Student | null>(null);

  selectedStudent$ = this.selectedStudentSubject.asObservable();

  // Load Students from Local Storage
  private loadStudents(): Student[] {

    const saved = localStorage.getItem('students');

    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        fullName: 'Rahul Kumar',
        email: 'rahul@gmail.com',
        course: 'java',
        age: 22
      },
      {
        id: 2,
        fullName: 'Priya Sharma',
        email: 'priya@gmail.com',
        course: 'angular',
        age: 23
      }
    ];

  }

  // Generate Next ID
  private getNextId(): number {

    return this.students.length
      ? Math.max(...this.students.map(s => s.id)) + 1
      : 1;

  }

  // Get All Students
  getStudents(): Student[] {
    return this.students;
  }

  // Add Student
  addStudent(student: Omit<Student, 'id'>): void {

    const newStudent: Student = {
      id: this.nextId++,
      ...student
    };

    this.students.push(newStudent);

    this.saveStudents();

  }

  // Update Student
  updateStudent(updatedStudent: Student): void {

    this.students = this.students.map(student =>
      student.id === updatedStudent.id
        ? updatedStudent
        : student
    );

    this.saveStudents();

  }

  // Delete Student
  deleteStudent(id: number): void {

    this.students = this.students.filter(
      student => student.id !== id
    );

    this.saveStudents();

  }

  // Select Student for Editing or Clear Selection
  selectStudent(student: Student | null): void {

    this.selectedStudentSubject.next(student);

  }

  // Save Students to Local Storage
  private saveStudents(): void {

    localStorage.setItem(
      'students',
      JSON.stringify(this.students)
    );

    this.studentSubject.next([...this.students]);

  }

}