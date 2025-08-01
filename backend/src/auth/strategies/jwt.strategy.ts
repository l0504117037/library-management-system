
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { UsersService } from '../../users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    // משוך את הסוד מהסביבה
    const secret = configService.get<string>('JWT_SECRET');
    if (!secret) {
      // אם הסוד לא מוגדר — כשל חמור, אז נזרק חריג
      throw new Error('JWT_SECRET is not defined in the environment variables');
    }

    // קריאה ל־super עם התצורה של passport-jwt
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // טוקן מגיע ב־Authorization: Bearer <token>
      ignoreExpiration: false, // לא להתעלם מתוקף; טוקן שפג תוקף נדחה
      secretOrKey: secret, // הסוד לשם אימות החתימה
    });
  }

  /**
   * Passport יפעיל את הפונקציה הזו אחרי שפיצח והוולידט את הטוקן.
   * `payload` הוא גוף ה־JWT. בהנחה שבנינו אותו כך ש־sub = userId.
   *
   * מטרת הפונקציה: לאמת שהמשתמש קיים (ולמשוך אותו ממסד הנתונים)
   * ולהחזיר את המידע שיילך לתוך req.user.
   */
  async validate(payload: any) {
    const user = await this.usersService.findOneById(payload.sub);

    if (!user) {
      // אם אין משתמש תואם, דוחים את הגישה
      throw new UnauthorizedException("User not found.");
    }

    // מחזירים רק השדות הדרושים (מניעת חשיפת מידע מיותר)
    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}