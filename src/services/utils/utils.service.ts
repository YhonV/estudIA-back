import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UtilsService {
    
    async genHashPassword(password: string): Promise<string>{
        const salt = await bcrypt.genSalt();
        const hash = await bcrypt.hash(password, salt);
        return hash;
    }

    async compareHashPassword(password: string, passwordHasheada: string): Promise<boolean>{
        const isMatch = await bcrypt.compare(password, passwordHasheada);
        return isMatch;
    }
}
