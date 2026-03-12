import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsersService } from './users.service';

@Module({
  // Registra la entidad User con TypeORM para que el repositorio pueda ser inyectado
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService],
  // Exporta el servicio para que pueda ser utilizado en otros módulos (como AuthModule)
  exports: [UsersService],
})
export class UsersModule {}
