/**
 * Alors ici c'est le contrôleur Users - c'est l'interface entre le frontend
 * et ma logique métier. Quand le frontend appelle une route, c'est ici
 * que ça arrive en premier.
 * 
 * Rappel pour moi :
 * - Les routes /profile sont pour les utilisateurs connectés (protégées par JWT)
 * - Les routes admin sont protégées par rôle 
 * - Toujours exclure le mot de passe des réponses pour la sécurité
 * - Les DTOs valident les données entrantes
 * 
 * Si je veux ajouter une nouvelle route pour les users,
 * c'est ici que je dois l'ajouter.
 */
import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query,
  UseGuards,
  Request,
  UseInterceptors,
  ClassSerializerInterceptor
} from '@nestjs/common';
import { UsersService } from './users.service';
import { UserDocument } from './schemas/user.schema';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@Controller('users')
@UseInterceptors(ClassSerializerInterceptor)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req) {
    const user = await this.usersService.findById(req.user.userId) as UserDocument;
    if (!user) {
      throw new Error('User not found');
    }
    
    const { password, ...userWithoutPassword } = user.toObject();
    return userWithoutPassword;
  }

  
  @Put('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Request() req, @Body() updateUserDto: UpdateUserDto) {
    const updatedUser = await this.usersService.updateProfile(
      req.user.userId, 
      updateUserDto
    ) as UserDocument;
    
    if (!updatedUser) {
      throw new Error('User not found');
    }
    
    const { password: _, ...userWithoutPassword } = updatedUser.toObject();
    return userWithoutPassword;
  }

  
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getAllUsers(@Query('role') role?: string) {
    if (role) {
      return this.usersService.findByRole(role);
    }
    return this.usersService.findAll();
  }

  
  @Get('search')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async searchUsers(@Query('q') query: string) {
    return this.usersService.searchUsers(query);
  }

  
  @Get('stats')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getStats() {
    return this.usersService.getStats();
  }

  
  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async getUserById(@Param('id') id: string) {
    const user = await this.usersService.findById(id) as UserDocument;
    if (!user) {
      throw new Error('User not found');
    }
    
    const { password, ...userWithoutPassword } = user.toObject();
    return userWithoutPassword;
  }

  
  @Put(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async updateUserStatus(
    @Param('id') id: string, 
    @Body() body: { status: string }
  ) {
    const updatedUser = await this.usersService.updateStatus(id, body.status) as UserDocument;
    if (!updatedUser) {
      throw new Error('User not found');
    }
    
    const { password, ...userWithoutPassword } = updatedUser.toObject();
    return userWithoutPassword;
  }


  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async deleteUser(@Param('id') id: string) {
    const deleted = await this.usersService.delete(id);
    if (!deleted) {
      throw new Error('User not found');
    }
    
    return { message: 'User deleted successfully' };
  }
} 