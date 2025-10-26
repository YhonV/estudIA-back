import { Global, Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { databaseConfig } from './database.config';

@Global()
@Module({
    imports: [SequelizeModule.forRoot(databaseConfig)],
    providers: [
        {
            provide: 'SEQUELIZE',
            useFactory: async () => {
                const sequelize = new Sequelize(databaseConfig);
                await sequelize.authenticate();
                return sequelize;
            },
        },
    ],
    exports: ['SEQUELIZE']
})
export class DatabaseModule {}