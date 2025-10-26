import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './services/users/users.module';
import { DatabaseModule } from './database/database.module';
import { UtilsModule } from './services/utils/utils.module';
import { DocumentsModule } from './modules/documents/documents.module';

@Module({
  imports: [AuthModule, UsersModule, DatabaseModule, UtilsModule, DocumentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
