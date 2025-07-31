import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable ,UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';
import { jwtConstants } from '../auth.module';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
     const secret = configService.get<string>('JWT_SECRET');
     if (!secret) {
        throw new Error('JWT_SECRET is not defined in the environment variables');
    }
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret, // השתמש במשתנה המקומי
    });
  }

  // passport יפענח את הטוקן וישלח את התוכן שלו (payload) לפונקציה הזו
  async validate(payload: any) {
    const user = await this.usersService.findOneById(payload.sub);

    if (!user) {
        throw new UnauthorizedException("User not found.");
    }

    // במקום לנסות להסיר את הסיסמה, פשוט נבנה אובייקט חדש עם מה שאנחנו כן רוצים
    return {
        id: user.id,
        name: user.name,
        email: user.email,
    };
  }}