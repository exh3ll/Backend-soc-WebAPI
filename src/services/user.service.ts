import { userRepository } from '../repositories/user.repository';
import { CreateUserDto, UpdateUserDto } from '../dtos/user.dto';
import { User } from '../types/user.types';

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

class UserService {
  getAll(): User[] {
    return userRepository.findAll();
  }

  getById(id: string): User {
    const user = userRepository.findById(id);
    if (!user) throw new ApiError(404, 'User not found');
    return user;
  }

  create(dto: CreateUserDto): User {
    if (userRepository.findById(dto.id)) {
      throw new ApiError(409, 'User ID already exists');
    }
    if (userRepository.findByEmail(dto.email)) {
      throw new ApiError(409, 'Email already exists');
    }
    if (userRepository.findByUsername(dto.username)) {
      throw new ApiError(409, 'Username already exists');
    }

    const user: User = {
      id: dto.id,
      username: dto.username,
      email: dto.email,
      name: dto.name,
      age: dto.age ?? null,
    };

    return userRepository.create(user);
  }

  update(id: string, dto: UpdateUserDto): User {
    const existing = userRepository.findById(id);
    if (!existing) throw new ApiError(404, 'User not found');

    const byEmail = userRepository.findByEmail(dto.email);
    if (byEmail && byEmail.id !== id) throw new ApiError(409, 'Email already exists');

    const byUsername = userRepository.findByUsername(dto.username);
    if (byUsername && byUsername.id !== id) throw new ApiError(409, 'Username already exists');

    const updated = userRepository.update(id, { ...dto });
    if (!updated) throw new ApiError(500, 'Failed to update user');
    return updated;
  }

  delete(id: string): void {
    const ok = userRepository.delete(id);
    if (!ok) throw new ApiError(404, 'User not found');
  }
}

export const userService = new UserService();
