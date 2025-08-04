/**
 * ici c'est le DTO pour réinitialiser le mot de passe - c'est lui qui valide
 * le token et le nouveau mot de passe quand quelqu'un clique sur le lien
 * dans l'email de reset.
 * 
 * Rappel pour moi :
 * - Le token vient du lien dans l'email
 * - Le nouveau mot de passe doit respecter les règles de sécurité
 * - Synchronisé avec le formulaire de reset du frontend
 */
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @IsString({ message: 'Token doit être une chaîne' })
  @IsNotEmpty({ message: 'Token requis' })
  token: string;

  @IsString({ message: 'Mot de passe doit être une chaîne' })
  @MinLength(6, { message: 'Mot de passe doit contenir au moins 6 caractères' })
  password: string;
} 