import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { Student } from '../../models/student';

import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-edit',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './student-edit.component.html',

  styleUrl: './student-edit.component.css',
})
export class StudentEditComponent implements OnInit {
  student?: Student;

  constructor(
    private route: ActivatedRoute,

    private studentService: StudentService,

    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.student = this.studentService.getStudentById(id);

    if (!this.student) {
      alert('Student not found');

      this.router.navigate(['/students']);
    }
  }

  updateStudent(): void {
    if (!this.student) {
      return;
    }

    if (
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

    this.studentService.updateStudent(this.student);

    alert('Student updated successfully');

    this.router.navigate(['/students']);
  }

  cancel(): void {
    this.router.navigate(['/students']);
  }
}
