import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UsersService } from './users.service';

@Module({
  // Register the User entity so TypeORM can use it in this module
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UsersService],
  // Export UsersService so AuthModule can use it
  exports: [UsersService],
})
export class UsersModule {}
