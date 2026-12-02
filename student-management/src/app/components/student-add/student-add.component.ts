import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { Student } from '../../models/student';

import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-add',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './student-add.component.html',

  styleUrl: './student-add.component.css',
})
export class StudentAddComponent {
  student: Student = {
    id: 0,

    name: '',

    surname: '',

    age: 0,

    mobile: '',

    category: '',

    gender: '',

    className: '',
  };

  constructor(
    private studentService: StudentService,

    private router: Router,
  ) {}

  addStudent(): void {
    if (
      !this.student.id ||
      !this.student.name.trim() ||
      !this.student.surname.trim() ||
      !this.student.age ||
      !this.student.mobile.trim() ||
      !this.student.category ||
      !this.student.gender ||
      !this.student.className
    ) {
      alert('Please fill all fields');

      return;
    }

    if (this.student.mobile.length !== 10) {
      alert('Mobile number must be 10 digits');

      return;
    }

    const existingStudent = this.studentService.getStudentById(this.student.id);

    if (existingStudent) {
      alert('Student ID already exists');

      return;
    }

    this.studentService.addStudent(this.student);

    alert('Student added successfully');

    this.router.navigate(['/students']);
  }

  cancel(): void {
    this.router.navigate(['/students']);
  }
}
