import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ActivatedRoute, RouterLink } from '@angular/router';

import { Student } from '../../models/student';

import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-view',

  standalone: true,

  imports: [CommonModule, RouterLink],

  templateUrl: './student-view.component.html',

  styleUrl: './student-view.component.css',
})
export class StudentViewComponent implements OnInit {
  student?: Student;

  constructor(
    private route: ActivatedRoute,

    private studentService: StudentService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.student = this.studentService.getStudentById(id);
  }
}
