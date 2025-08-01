
import { Controller, Post, UseGuards, Request, Get, Body, BadRequestException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

/**
 * AuthController - מנהל את נקודות הקצה של רישום, התחברות ובדיקת פרופיל.
 */
@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  /**
   * POST /auth/signup
   * רישום משתמש חדש.
   * 
   * הערה: כרגע אין ולידציה מחמירה; טוב להחליף את `body` ב־DTO עם decorators של class-validator.
   * לדוגמה: אימייל חוקי, סיסמה באורך מינימלי וכו'.
   */
  @Post('signup')
  async signup(@Body() body: any) {
    // כאן אפשר להוסיף בדיקות בסיסיות ידניות אם אין DTO בשלב זה
    if (!body.email || !body.password) {
      throw new BadRequestException('Email and password are required.');
    }
    return this.usersService.create(body);
  }

  /**
   * POST /auth/login
   * כניסה באמצעות אסטרטגיית Local (אימייל + סיסמה).
   * Passport יפעיל את LocalStrategy, ואם האימות עובר — req.user יכיל את המשתמש המאומת.
   * אחרי זה, ננפיק טוקן דרך AuthService.login.
   */
  @UseGuards(AuthGuard('local'))
  @Post('login')
  async login(@Request() req: any) {
    return this.authService.login(req.user);
  }

  /**
   * GET /auth/profile
   * נתיב מוגן שמחזיר את פרטי המשתמש מתוך ה־JWT.
   * דורש טוקן בגישה דרך Passport JWT Guard.
   */
  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Request() req: any) {
    return req.user;
  }
}
