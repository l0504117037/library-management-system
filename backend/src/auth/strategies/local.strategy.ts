
import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';

import { AuthService } from '../auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    // מגדירים שדה משתמש מותאם: כאן משתמשים ב־email במקום username
    super({ usernameField: 'email' });
  }

  /**
   * Passport יריץ את הפונקציה הזו עם הערכים שהתקבלו מהבodi של הבקשה.
   * המטרה: לאמת אם האימייל והסיסמה תואמות משתמש קיים.
   *
   * @param email - כתובת דוא"ל שנשלחת כ־username
   * @param pass - הסיסמה
   * @returns משתמש מאומת או זורק חריגה אם לא תקין
   */
  async validate(email: string, pass: string): Promise<any> {
    const user = await this.authService.validateUser(email, pass);
    if (!user) {
      // במקרה של אימות כושל: ניתן לזרוק חריגה כדי ש־AuthGuard יחזיר 401
      throw new UnauthorizedException('Invalid email or password');
    }
    // מחזירים את המשתמש; יופיע ב־req.user
    return user;
  }
}