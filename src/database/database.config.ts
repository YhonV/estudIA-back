export const databaseConfig = {
    dialect: 'sqlite' as const,
    storage: './estudIA.db',
    autoLoadModels: true,
    synchronize: false
};