import { UserService, RegisterUserDto } from '../Services/UserService';
import { User } from '../Models/types';

export class UserController {
  constructor(private readonly userService: UserService) {}

  register(dto: RegisterUserDto): { success: boolean; data?: User; error?: string } {
    try {
      const user = this.userService.register(dto);
      return { success: true, data: user };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Error desconocido',
      };
    }
  }

  getUser(id: string): { success: boolean; data?: User; error?: string } {
    const user = this.userService.getById(id);
    if (!user) {
      return { success: false, error: `Usuario ${id} no encontrado` };
    }
    return { success: true, data: user };
  }

  listUsers(): User[] {
    return this.userService.getAll();
  }
}
