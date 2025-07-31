
import { Controller, Post, UseGuards, Request, Get, Body } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
  constructor(
      private authService: AuthService,
      private usersService: UsersService,
    ) {}
    
  // Endpoint לרישום
  @Post('signup')
  async signup(@Body() body) {
      // כאן צריך להוסיף ולידציה עם DTO, אבל נשמור על פשטות
      return this.usersService.create(body);
  }

  // Endpoint להתחברות
  @UseGuards(AuthGuard('local'))
  @Post('login')
  async login(@Request() req) {
    return this.authService.login(req.user);
  }

  // Endpoint מוגן לבדיקה
  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}