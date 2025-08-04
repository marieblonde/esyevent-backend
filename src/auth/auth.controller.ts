/**
 * ici c'est le contrôleur d'authentification - c'est lui qui expose les routes
 * pour l'inscription et la connexion. Quand le frontend veut s'inscrire ou
 * se connecter, c'est ici que ça arrive.
 * 
 * Rappel pour moi :
 * - POST /auth/register pour créer un compte
 * - POST /auth/login pour se connecter
 * - POST /auth/forgot-password pour demander un reset
 * - POST /auth/reset-password pour réinitialiser le mot de passe
 * - Les DTOs valident les données entrantes
 * - Je retourne toujours un token JWT avec les infos utilisateur
 */
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from '../users/dto/login.dto';
import { ForgotPasswordDto } from '../users/dto/forgot-password.dto';
import { ResetPasswordDto } from '../users/dto/reset-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    return this.authService.forgotPassword(forgotPasswordDto);
  }

  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }
} 