import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-edit.component.html',
  styleUrl: './user-edit.component.css',
})
export class UserEditComponent implements OnInit {
  userId!: number;

  user: User = {
    firstName: '',

    lastName: '',

    email: '',

    age: 0,
  };

  constructor(
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadUser();
  }

  loadUser(): void {
    const user = this.userService.getUser(this.userId);

    if (user) {
      this.user = {
        ...user,
      };
    } else {
      alert('User not found');

      this.router.navigate(['/users']);
    }
  }

  updateUser(): void {
    this.userService.updateUser(this.userId, this.user);

    alert('User updated successfully');

    this.router.navigate(['/users']);
  }
}
