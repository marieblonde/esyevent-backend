/**
 * ici c'est la stratégie JWT pour Passport - c'est elle qui vérifie les tokens
 * JWT et récupère les informations utilisateur. Quand une route est protégée,
 * c'est ici que ça passe en premier pour valider le token.
 * 
 * Rappel pour moi :
 * - Elle lit le token depuis le header Authorization
 * - Elle vérifie que le token est valide avec la clé secrète
 * - Elle récupère l'utilisateur depuis la DB
 * - Elle vérifie que le compte est actif
 */
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';
import { UserDocument } from '../../users/schemas/user.schema';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    const user = await this.usersService.findById(payload.userId) as UserDocument;
    
    if (!user) {
      throw new UnauthorizedException('Utilisateur non trouvé');
    }
    
    if (user.status !== 'active') {
      throw new UnauthorizedException('Compte désactivé');
    }
    
    return {
      userId: user._id as string,
      email: user.email,
      role: user.role,
      name: user.name
    };
  }
} 