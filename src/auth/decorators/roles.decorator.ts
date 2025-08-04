/**
 * ici c'est le décorateur de rôles - c'est lui qui permet de définir
 * quels rôles peuvent accéder à une route. Quand je mets @Roles('admin')
 * sur une méthode, ça dit que seuls les admins peuvent y accéder.
 * 
 * Rappel pour moi :
 * - Il stocke les rôles dans les métadonnées de la route
 * - Le guard RolesGuard lit ces métadonnées pour vérifier les permissions
 * - Je peux mettre plusieurs rôles : @Roles('admin', 'prestataire')
 */
import { SetMetadata } from '@nestjs/common';

export const Roles = (...roles: string[]) => SetMetadata('roles', roles); 