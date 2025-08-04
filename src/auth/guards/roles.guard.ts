/**
 * ici c'est le guard de rôles - c'est lui qui vérifie que l'utilisateur
 * a le bon rôle pour accéder à une route. Quand je mets @Roles('admin')
 * sur une route, c'est ce guard qui vérifie le rôle.
 * 
 * Rappel pour moi :
 * - Il lit les rôles autorisés depuis le décorateur @Roles()
 * - Il vérifie que l'utilisateur a un des rôles autorisés
 * - Il bloque l'accès si le rôle ne correspond pas
 */
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.role === role);
  }
} 