# 🔐 Configuration de l'Authentification

## Variables d'environnement requises

Créez un fichier `.env` à la racine du projet avec :

```env
# Configuration MongoDB
MONGODB_URI=mongodb://localhost:27017/ezyevent

# Configuration JWT
JWT_SECRET=votre_secret_jwt_tres_securise_ici
JWT_EXPIRES_IN=24h

# Configuration du serveur
PORT=3000
NODE_ENV=development
```

## Dépendances à installer

```bash
npm install @nestjs/jwt @nestjs/passport passport passport-jwt class-validator class-transformer
npm install --save-dev @types/passport-jwt
```

## Endpoints d'authentification

### Inscription
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "+1234567890",
  "role": "client"
}
```

### Connexion
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

## Protection des routes

### Routes protégées par JWT
```typescript
@UseGuards(JwtAuthGuard)
@Get('profile')
async getProfile() { ... }
```

### Routes protégées par rôle
```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
@Get('users')
async getAllUsers() { ... }
```

## Synchronisation avec le frontend

Les DTOs sont synchronisés avec les formulaires frontend :
- `CreateUserDto` ↔ Formulaire d'inscription
- `LoginDto` ↔ Formulaire de connexion
- `UpdateUserDto` ↔ Formulaire de profil

## Structure des tokens JWT

```json
{
  "userId": "user_id",
  "email": "user@example.com",
  "role": "client",
  "iat": 1234567890,
  "exp": 1234654290
}
``` 