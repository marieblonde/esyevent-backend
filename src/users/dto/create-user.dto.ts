/**
 * ici c'est le DTO pour créer un utilisateur - c'est lui qui valide les données
 * quand quelqu'un s'inscrit. Il s'assure que les données sont correctes
 * avant de les envoyer au service.
 * 
 * Rappel pour moi :
 * - @IsEmail() vérifie que c'est un email valide
 * - @MinLength(6) pour le mot de passe
 * - @Transform() pour nettoyer les données (trim, lowercase)
 * - @IsEnum() pour limiter les rôles possibles
 * - Synchronisé avec le formulaire d'inscription du frontend
 */
import { IsEmail, IsString, IsNotEmpty, MinLength, IsEnum, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
  @IsEmail({}, { message: 'Email invalide' })
  @IsNotEmpty({ message: 'Email requis' })
  @Transform(({ value }) => value.toLowerCase().trim())
  email: string;

  @IsString({ message: 'Mot de passe doit être une chaîne' })
  @MinLength(6, { message: 'Mot de passe doit contenir au moins 6 caractères' })
  password: string;

  @IsString({ message: 'Nom doit être une chaîne' })
  @IsNotEmpty({ message: 'Nom requis' })
  @Transform(({ value }) => value.trim())
  name: string;

  @IsString({ message: 'Téléphone doit être une chaîne' })
  @IsNotEmpty({ message: 'Téléphone requis' })
  phone: string;

  @IsEnum(['client', 'prestataire', 'admin'], { 
    message: 'Rôle doit être client, prestataire ou admin' 
  })
  @IsOptional()
  role: string = 'client';
} 