/**
 * ici c'est le DTO pour la connexion - c'est lui qui valide les données
 * quand quelqu'un se connecte. Il vérifie que l'email et le mot de passe
 * sont présents et corrects.
 * 
 * Rappel pour moi :
 * - @IsEmail() pour valider l'email
 * - @IsNotEmpty() pour s'assurer que les champs ne sont pas vides
 * - @Transform() pour nettoyer l'email (lowercase, trim)
 * - Synchronisé avec le formulaire de connexion du frontend
 */
import { IsEmail, IsString, IsNotEmpty } from 'class-validator';
import { Transform } from 'class-transformer';

export class LoginDto {
  @IsEmail({}, { message: 'Email invalide' })
  @IsNotEmpty({ message: 'Email requis' })
  @Transform(({ value }) => value.toLowerCase().trim())
  email: string;

  @IsString({ message: 'Mot de passe doit être une chaîne' })
  @IsNotEmpty({ message: 'Mot de passe requis' })
  password: string;
} 