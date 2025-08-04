/**
 * ici c'est le module Users - c'est le point d'entrée principal pour tout ce qui
 * concerne les utilisateurs dans mon app. C'est ici que je dis à NestJS comment
 * organiser tout ce qui touche aux utilisateurs.
 * 
 * Rappel pour moi :
 * - Ce module importe le schéma MongoDB pour les users
 * - Il expose le service UsersService pour que d'autres modules puissent l'utiliser
 * - Le contrôleur gère les routes HTTP
 * - Le service contient toute la logique métier
 */
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema }
    ])
  ],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService]
})
export class UsersModule {} 