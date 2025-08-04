/**
 * ici c'est le guard JWT - c'est lui qui protège les routes en vérifiant
 * que l'utilisateur a un token valide. Quand je mets @UseGuards(JwtAuthGuard)
 * sur une route, c'est ce guard qui s'exécute.
 * 
 * Rappel pour moi :
 * - Il utilise la stratégie JWT pour valider le token
 * - Si le token est invalide, il bloque l'accès
 * - Si le token est valide, il ajoute les infos user à req.user
 */
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {} 