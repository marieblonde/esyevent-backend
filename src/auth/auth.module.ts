/**
 * ici c'est le module d'authentification - c'est ici que je configure tout ce qui
 * concerne l'auth dans mon app. JWT, Passport, et tous les services d'auth
 * sont configurés ici.
 * 
 * Rappel pour moi :
 * - JwtModule pour gérer les tokens JWT
 * - PassportModule pour les stratégies d'auth
 * - JwtStrategy pour valider les tokens
 * - AuthService pour la logique métier
 * - AuthController pour les routes
 */
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { 
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '24h') 
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService, JwtStrategy],
})
export class AuthModule {} 