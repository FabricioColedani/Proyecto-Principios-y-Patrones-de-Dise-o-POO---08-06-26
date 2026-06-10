import { User } from '../Models/types';
import { DatabaseConnection } from '../Config/DatabaseConnection';
import { IUserRepository } from './IUserRepository';

export class UserRepository implements IUserRepository {
  private readonly store = DatabaseConnection.getInstance().getStore();

  create(user: User): User {
    this.store.users.set(user.id, user);
    return user;
  }

  findById(id: string): User | undefined {
    return this.store.users.get(id);
  }

  findByEmail(email: string): User | undefined {
    return Array.from(this.store.users.values()).find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
  }

  findAll(): User[] {
    return Array.from(this.store.users.values());
  }

  update(user: User): User {
    this.store.users.set(user.id, user);
    return user;
  }

  delete(id: string): boolean {
    return this.store.users.delete(id);
  }
}
