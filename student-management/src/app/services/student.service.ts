import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private storageKey = 'students';

  constructor() {}

  // Get all students
  getStudents(): Student[] {
    const data = localStorage.getItem(this.storageKey);

    if (data) {
      return JSON.parse(data);
    }

    return [];
  }

  // Get student by ID
  getStudentById(id: number): Student | undefined {
    const students = this.getStudents();

    return students.find((student) => student.id === id);
  }

  // Add student
  addStudent(student: Student): void {
    const students = this.getStudents();

    students.push(student);

    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }

  // Update student
  updateStudent(student: Student): void {
    const students = this.getStudents();

    const index = students.findIndex((item) => item.id === student.id);

    if (index !== -1) {
      students[index] = student;
    }

    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }

  // Delete student
  deleteStudent(id: number): void {
    let students = this.getStudents();

    students = students.filter((student) => student.id !== id);

    localStorage.setItem(this.storageKey, JSON.stringify(students));
  }
}
