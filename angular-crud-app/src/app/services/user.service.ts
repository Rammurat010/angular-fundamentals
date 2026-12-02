import { Injectable } from '@angular/core';
import { User } from './user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private storageKey = 'users';

  constructor() {}

  // Get all users
  getUsers(): User[] {
    const data = localStorage.getItem(this.storageKey);

    return data ? JSON.parse(data) : [];
  }

  // Get single user
  getUser(id: number): User | undefined {
    const users = this.getUsers();

    return users.find((user) => user.id === id);
  }

  // Add user
  addUser(user: User): void {
    const users = this.getUsers();

    const newUser: User = {
      ...user,
      id: Date.now(),
    };

    users.push(newUser);

    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  // Update user
  updateUser(id: number, updatedUser: User): void {
    const users = this.getUsers();

    const index = users.findIndex((user) => user.id === id);

    if (index !== -1) {
      users[index] = {
        ...updatedUser,
        id: id,
      };

      localStorage.setItem(this.storageKey, JSON.stringify(users));
    }
  }

  // Delete user
  deleteUser(id: number): void {
    const users = this.getUsers();

    const filteredUsers = users.filter((user) => user.id !== id);

    localStorage.setItem(this.storageKey, JSON.stringify(filteredUsers));
  }
}
