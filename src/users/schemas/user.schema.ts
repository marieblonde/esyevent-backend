/**
 * Alors ici c'est le schéma User - c'est comme le "plan" de ce qu'un utilisateur
 * contient dans ma base de données. C'est ici que je définis tous les champs
 * qu'un utilisateur peut avoir.
 * 
 * Rappel pour moi :
 * - @Prop() = propriété MongoDB
 * - required: true = obligatoire
 * - unique: true = pas de doublons
 * - enum = valeurs autorisées seulement
 * - default = valeur par défaut
 * 
 * Les utilisateurs peuvent être : clients, prestataires, ou admins
 * Le statut peut être : active, inactive, suspended
 * 
 * Si je modifie ce schéma, je dois penser à migrer les données existantes !
 */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  phone: string;

  @Prop({ 
    required: true, 
    enum: ['client', 'prestataire', 'admin'],
    default: 'client'
  })
  role: string;

  @Prop({ 
    enum: ['active', 'inactive', 'suspended'],
    default: 'active'
  })
  status: string;

  @Prop()
  lastLoginAt: Date;

  @Prop()
  ville?: string;

  @Prop()
  adresse?: string;

  @Prop()
  photo?: string;

  // seulement si role = 'prestataire'
  @Prop()
  matricule?: string;

  @Prop()
  description?: string;

  @Prop()
  zone?: string;

  @Prop()
  site?: string;

  @Prop()
  facebook?: string;

  @Prop()
  instagram?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.index({ role: 1 });
UserSchema.index({ status: 1 });
UserSchema.index({ createdAt: -1 });