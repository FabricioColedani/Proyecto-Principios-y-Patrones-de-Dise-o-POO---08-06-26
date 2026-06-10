import { User } from '../Models/types';

export interface IUserRepository {
  create(user: User): User;
  findById(id: string): User | undefined;
  findByEmail(email: string): User | undefined;
  findAll(): User[];
  update(user: User): User;
  delete(id: string): boolean;
}
