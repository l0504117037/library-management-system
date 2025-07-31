import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module'; 
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LocalStrategy } from './strategies/local.strategy';
import { JwtStrategy } from './strategies/jwt.strategy';

export const jwtConstants = {
  secret: 'a94f8c1b7d2e43f9a5c8e0d1b6f4732c9f5a8e3d2b7c4a1e9d3f6b7e2c1a4f9b', 
 
};

@Module({
  imports: [
    UsersModule, 
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
         useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'), 
        signOptions: { expiresIn: '1h' },
      }),
          inject: [ConfigService],
  
    }),
  ],
  providers: [AuthService, LocalStrategy, JwtStrategy], 

  controllers: [AuthController],
  exports: [AuthService],

})
export class AuthModule {}