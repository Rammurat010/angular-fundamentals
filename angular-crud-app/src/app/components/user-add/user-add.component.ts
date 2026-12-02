import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-user-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-add.component.html',
  styleUrl: './user-add.component.css',
})
export class UserAddComponent {
  user: User = {
    firstName: '',

    lastName: '',

    email: '',

    age: 0,
  };

  constructor(
    private userService: UserService,
    private router: Router,
  ) {}

  addUser(): void {
    this.userService.addUser(this.user);

    alert('User added successfully');

    this.router.navigate(['/users']);
  }
}
