import { randomUUID } from 'crypto';
import { IUserRepository } from '../Repositories/IUserRepository';
import { User, NotificationChannel } from '../Models/types';

export interface RegisterUserDto {
  name: string;
  email: string;
  notificationChannel: NotificationChannel;
}

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  register(dto: RegisterUserDto): User {
    const existing = this.userRepository.findByEmail(dto.email);
    if (existing) {
      throw new Error(`El email ${dto.email} ya está registrado`);
    }

    const user: User = {
      id: randomUUID(),
      name: dto.name,
      email: dto.email,
      notificationChannel: dto.notificationChannel,
      hasPremiumAccess: false,
      createdAt: new Date(),
    };

    return this.userRepository.create(user);
  }

  getById(id: string): User | undefined {
    return this.userRepository.findById(id);
  }

  getAll(): User[] {
    return this.userRepository.findAll();
  }
}
