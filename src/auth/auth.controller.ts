import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { SignInDto } from './dto/signin.dto';

@Controller()  // No prefix — routes will be /signup and /signin directly
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /signup/
  @Post('signup')
  async signup(@Body() createUserDto: CreateUserDto) {
    return this.authService.signup(createUserDto);
  }

  // POST /signin/
  // HttpCode 200 because NestJS defaults POST to 201, but login should return 200
  @Post('signin')
  @HttpCode(HttpStatus.OK)
  async signin(@Body() signInDto: SignInDto) {
    return this.authService.signin(signInDto);
  }
}
