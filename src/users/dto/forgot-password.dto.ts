/**
 * ici c'est le DTO pour demander un reset de mot de passe - c'est lui qui valide
 * l'email quand quelqu'un oublie son mot de passe et veut le réinitialiser.
 * 
 * Rappel pour moi :
 * - Seulement l'email est nécessaire pour cette étape
 * - @Transform() pour nettoyer l'email
 * - Synchronisé avec le formulaire "mot de passe oublié" du frontend
 */
import { IsEmail, IsNotEmpty } from 'class-validator';
import { Transform } from 'class-transformer';

export class ForgotPasswordDto {
  @IsEmail({}, { message: 'Email invalide' })
  @IsNotEmpty({ message: 'Email requis' })
  @Transform(({ value }) => value.toLowerCase().trim())
  email: string;
} 