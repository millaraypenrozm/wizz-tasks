import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    // Carga las variables de entorno desde un archivo .env y las hace disponibles globalmente en toda la aplicación
    ConfigModule.forRoot({ isGlobal: true }),

    // Configura la conexión a la base de datos PostgreSQL y las variables de entorno para los parámetros de conexión
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: parseInt(config.get('DB_PORT'), 10),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        // Crea automáticamente las tablas en la base de datos basándose en las entidades definidas
        synchronize: true,
        ssl: config.get('DB_SSL') === 'true'
          ? { rejectUnauthorized: false }
          : false,
      }),
    }),

    UsersModule,
    AuthModule,
    TasksModule,
  ],
})
export class AppModule {}
