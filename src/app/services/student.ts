import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  // In-memory student array
  private students: Student[] = [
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

  private nextId = 3;

  private studentSubject =
    new BehaviorSubject<Student[]>([...this.students]);

  students$ = this.studentSubject.asObservable();

  private selectedStudentSubject =
    new BehaviorSubject<Student | null>(null);

  selectedStudent$ = this.selectedStudentSubject.asObservable();

  // Get all students
  getStudents(): Student[] {
    return [...this.students];
  }

  // Add student
  addStudent(student: Omit<Student, 'id'>): void {

    const newStudent: Student = {
      id: this.nextId++,
      ...student
    };

    this.students.push(newStudent);

    this.updateStudentList();
  }

  // Update student
  updateStudent(updatedStudent: Student): void {

    this.students = this.students.map(student =>
      student.id === updatedStudent.id
        ? updatedStudent
        : student
    );

    this.updateStudentList();
  }

  // Delete student
  deleteStudent(id: number): void {

    this.students = this.students.filter(
      student => student.id !== id
    );

    this.updateStudentList();
  }

  // Select student for editing
  selectStudent(student: Student | null): void {
    this.selectedStudentSubject.next(student);
  }

  // Update observable student list
  private updateStudentList(): void {
    this.studentSubject.next([...this.students]);
  }
}