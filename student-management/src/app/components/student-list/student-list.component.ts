import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

import { Student } from '../../models/student';

import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',

  standalone: true,

  imports: [CommonModule, FormsModule, RouterLink],

  templateUrl: './student-list.component.html',

  styleUrl: './student-list.component.css',
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];

  searchId: string = '';

  searchName: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  get filteredStudents(): Student[] {
    return this.students.filter((student) => {
      const idMatch =
        this.searchId === '' || student.id.toString().includes(this.searchId);

      const nameMatch =
        this.searchName === '' ||
        student.name.toLowerCase().includes(this.searchName.toLowerCase());

      return idMatch && nameMatch;
    });
  }

  deleteStudent(id: number): void {
    const confirmDelete = confirm(
      'Are you sure you want to delete this student?',
    );

    if (confirmDelete) {
      this.studentService.deleteStudent(id);

      this.loadStudents();

      alert('Student deleted successfully');
    }
  }

  clearSearch(): void {
    this.searchId = '';

    this.searchName = '';
  }
}
