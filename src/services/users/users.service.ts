import { Injectable } from '@nestjs/common';
import { User } from 'src/Interfaces/user.model';
import { UsersRepository } from 'src/modules/auth/database/user.repository';

@Injectable()
export class UsersService {

    constructor(private userRepository: UsersRepository){}

    async findOne(email: string): Promise<User | undefined> {
        return this.userRepository.findUserByUsername(email);
    }

    async saveUser(email: string, username: string, password: string): Promise<number | null> {
        return this.userRepository.saveUser(email, username, password);
    }
}
