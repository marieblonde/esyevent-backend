/**
 * ici c'est le DTO pour mettre à jour un utilisateur - c'est lui qui valide
 * les données quand quelqu'un modifie son profil. Tous les champs sont
 * optionnels car on peut modifier seulement certains champs.
 * 
 * Rappel pour moi :
 * - Tous les champs sont @IsOptional() car on peut modifier partiellement
 * - @IsUrl() pour valider les URLs (photo, site, réseaux sociaux)
 * - @Transform() pour nettoyer les chaînes (trim, lowercase)
 * - Synchronisé avec le formulaire de profil du frontend
 */
import { IsEmail, IsString, IsOptional, IsEnum, IsUrl } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateUserDto {
  @IsEmail({}, { message: 'Email invalide' })
  @IsOptional()
  @Transform(({ value }) => value?.toLowerCase().trim())
  email?: string;

  @IsString({ message: 'Nom doit être une chaîne' })
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  name?: string;

  @IsString({ message: 'Téléphone doit être une chaîne' })
  @IsOptional()
  phone?: string;

  @IsString({ message: 'Ville doit être une chaîne' })
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  ville?: string;

  @IsString({ message: 'Adresse doit être une chaîne' })
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  adresse?: string;

  @IsUrl({}, { message: 'URL de photo invalide' })
  @IsOptional()
  photo?: string;

  // Champs spécifiques aux prestataires
  @IsString({ message: 'Matricule doit être une chaîne' })
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  matricule?: string;

  @IsString({ message: 'Description doit être une chaîne' })
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  description?: string;

  @IsString({ message: 'Zone doit être une chaîne' })
  @IsOptional()
  @Transform(({ value }) => value?.trim())
  zone?: string;

  @IsUrl({}, { message: 'URL du site invalide' })
  @IsOptional()
  site?: string;

  @IsUrl({}, { message: 'URL Facebook invalide' })
  @IsOptional()
  facebook?: string;

  @IsUrl({}, { message: 'URL Instagram invalide' })
  @IsOptional()
  instagram?: string;
} 