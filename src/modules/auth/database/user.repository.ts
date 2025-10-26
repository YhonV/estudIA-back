import { Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import { Sequelize } from "sequelize";
import { User } from "src/Interfaces/user.model";

@Injectable()
export class UsersRepository{
    constructor(@Inject('SEQUELIZE') private sequelize: Sequelize) {}

    async findUserByUsername(email: string): Promise<User | null>{
        try{
            const [result] = await this.sequelize.query(
            'SELECT * FROM users WHERE email = ?',
                { replacements: [email]}
            );
            return result[0] as User || null;
        } catch(error){
            throw new InternalServerErrorException('Failed to find user');
        }
    }

    async saveUser(email: string, username: string, password: string): Promise<number | null>{
        try{
            await this.sequelize.query(
            'INSERT INTO users (username, password, email) VALUES (?,?,?)',
                { replacements: [username, password, email]}
            );
            const [result] = await this.sequelize.query('SELECT last_insert_rowid() as id');
            return result[0]?.['id'] || null;
        } catch(error){
            throw new InternalServerErrorException('Failed to save user');
        }
        
    }

}