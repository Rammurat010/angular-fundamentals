import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css',
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  searchText: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // Load users from localStorage
  loadUsers(): void {
    this.users = this.userService.getUsers();
  }

  // Search by name and email
  get filteredUsers(): User[] {
    const search = this.searchText.trim().toLowerCase();

    if (!search) {
      return this.users;
    }

    return this.users.filter((user) => {
      const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();

      const email = user.email.toLowerCase();

      return fullName.includes(search) || email.includes(search);
    });
  }

  // Delete
  deleteUser(id: number): void {
    const result = confirm('Are you sure you want to delete this user?');

    if (result) {
      this.userService.deleteUser(id);

      this.loadUsers();

      alert('User deleted successfully');
    }
  }
}
