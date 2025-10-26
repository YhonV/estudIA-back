import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersService } from 'src/services/users/users.service';
import { UsersModule } from 'src/services/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { jwt_constant } from 'src/config/constants';
import { UtilsService } from 'src/services/utils/utils.service';

@Module({
  imports: [UsersModule,
    JwtModule.register({
      global: true,
      secret: jwt_constant,
      signOptions: { expiresIn: '60s' }
    })
  ],
  controllers: [AuthController],
  providers: [AuthService, UtilsService],
})
export class AuthModule {}
