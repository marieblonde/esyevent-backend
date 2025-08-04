/**
 * ici c'est le service d'authentification - c'est là que je gère tout ce qui concerne
 * la connexion des utilisateurs. Quand quelqu'un s'inscrit, se connecte,
 * ou que je dois vérifier un token, c'est ici que ça se passe.
 * 
 * Rappel pour moi :
 * - JWT pour les tokens d'authentification
 * - bcrypt pour hasher les mots de passe
 * - Je vérifie que le compte est actif avant de connecter
 * - Je retourne toujours l'utilisateur sans le mot de passe
 * - Reset password avec tokens temporaires
 */
import { Injectable, UnauthorizedException, ConflictException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from '../users/dto/login.dto';
import { ForgotPasswordDto } from '../users/dto/forgot-password.dto';
import { ResetPasswordDto } from '../users/dto/reset-password.dto';
import { User, UserDocument } from '../users/schemas/user.schema';
import * as nodemailer from 'nodemailer';

// Configuration Gmail (très simple)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    try {
      const user = await this.usersService.create(createUserDto) as UserDocument;
      
      const payload = { 
        userId: user._id, 
        email: user.email, 
        role: user.role 
      };
      const token = this.jwtService.sign(payload);
      
      const { password, ...userWithoutPassword } = user.toObject();
      return {
        user: userWithoutPassword,
        token,
        message: 'Inscription réussie'
      };
    } catch (error) {
      if (error.message === 'Email already exists') {
        throw new ConflictException('Cet email est déjà utilisé');
      }
      throw error;
    }
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;
    
    const user = await this.usersService.findByEmail(email) as UserDocument;
    if (!user) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }
    
    if (user.status !== 'active') {
      throw new UnauthorizedException('Compte désactivé');
    }
    
    await this.usersService.updateLastLogin(user._id as string);
    
    const payload = { 
      userId: user._id as string, 
      email: user.email, 
      role: user.role 
    };
    const token = this.jwtService.sign(payload);
    
    const { password: _, ...userWithoutPassword } = user.toObject();
    return {
      user: userWithoutPassword,
      token,
      message: 'Connexion réussie'
    };
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
    const { email } = forgotPasswordDto;
    
    const user = await this.usersService.findByEmail(email) as UserDocument;
    if (!user) {
      return { message: 'Si cet email existe, un lien de réinitialisation a été envoyé' };
    }
    
    const resetToken = this.jwtService.sign(
      { userId: user._id, type: 'reset' },
      { expiresIn: '1h' }
    );
    
    await this.sendResetEmail(user.email, resetToken);
    
    return { message: 'Si cet email existe, un lien de réinitialisation a été envoyé' };
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto) {
    const { token, password } = resetPasswordDto;
    
    try {
      const payload = this.jwtService.verify(token);
      
      if (payload.type !== 'reset') {
        throw new UnauthorizedException('Token invalide');
      }
      
      const user = await this.usersService.findById(payload.userId) as UserDocument;
      if (!user) {
        throw new NotFoundException('Utilisateur non trouvé');
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      
      await this.usersService.updateProfile(user._id as string, { password: hashedPassword });
      
      return { message: 'Mot de passe réinitialisé avec succès' };
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Token expiré');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new UnauthorizedException('Token invalide');
      }
      throw error;
    }
  }

  async validateToken(token: string) {
    try {
      const payload = this.jwtService.verify(token);
      return payload;
    } catch (error) {
      throw new UnauthorizedException('Token invalide');
    }
  }

  generateToken(user: UserDocument) {
    const payload = { 
      userId: user._id, 
      email: user.email, 
      role: user.role 
    };
    return this.jwtService.sign(payload);
  }

  async sendResetEmail(email: string, resetToken: string) {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Réinitialisation de mot de passe - EzyEvent',
      html: `
        <h1>Réinitialisation de mot de passe</h1>
        <p>Cliquez sur ce lien pour réinitialiser votre mot de passe :</p>
        <a href="https://esyevent.vercel.app/reset-password?token=${resetToken}">
          Réinitialiser mon mot de passe
        </a>
        <p>Si vous n'avez pas demandé cette réinitialisation, ignorez cet email.</p>
      `
    };
    
    await transporter.sendMail(mailOptions);
  }
} 