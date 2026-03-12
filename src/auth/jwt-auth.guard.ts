import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// This guard protects routes — if no valid JWT, NestJS returns 401 automatically
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
