import { HttpException, HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/services/users/users.service';
import { UtilsService } from 'src/services/utils/utils.service';

@Injectable()
export class AuthService {
    constructor(
        private userService: UsersService,
        private jwtService: JwtService,
        private utilsService: UtilsService,
    ){}

    async signIn(email: string, pass: string): Promise<{access_token: string}>{
        const user = await this.userService.findOne(email);
        if (!user) throw new UnauthorizedException('User does not exist!')

        const comparePassword = await this.utilsService.compareHashPassword(pass, user.password);
        if (!comparePassword) throw new UnauthorizedException('Invalid credentials!')

        const payload = { sub: user.id, email: user.email }
        return { access_token: await this.jwtService.signAsync(payload)};
    }

    async signUp(email: string, username: string, pass: string){
        const user = await this.userService.findOne(email);
        if(user) throw new UnauthorizedException('Email already exist!')
            
        const passwordHash = await this.utilsService.genHashPassword(pass);
        return await this.userService.saveUser(email, username, passwordHash);
    }

}

