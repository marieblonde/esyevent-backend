/**
 * OK, ici c'est le service Users - c'est là que se trouve toute la logique métier
 * pour gérer les utilisateurs. C'est comme le "cerveau" de tout ce qui concerne
 * les utilisateurs dans mon app.
 * 
 * Rappel pour moi :
 * - Ce service fait le lien entre le contrôleur et la base de données
 * - Il contient toute la logique de création, modification, suppression d'users
 * - Il gère le hachage des mots de passe avec bcrypt
 * - Il fait les requêtes MongoDB via le modèle injecté
 * 
 * Si je veux ajouter une nouvelle fonctionnalité liée aux users,
 * c'est ici que je dois l'ajouter.
 */
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  
  async create(createUserDto: any): Promise<User> {
    const { email, password, name, phone, role } = createUserDto;
    
    const existingUser = await this.userModel.findOne({ email });
    if (existingUser) {
      throw new Error('Email already exists');
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = new this.userModel({
      email,
      password: hashedPassword,
      name,
      phone,
      role
    });
    
    return user.save();
  }
  
  
  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }
  
  
  async findById(id: string): Promise<User | null> {
    return this.userModel.findById(id).exec();
  }
  
  
  async updateLastLogin(id: string): Promise<User | null> {
    return this.userModel.findByIdAndUpdate(
      id, 
      { lastLoginAt: new Date() },
      { new: true }
    ).exec();
  }

  
  async updateProfile(id: string, updateProfileDto: any): Promise<User | null> {
    return this.userModel.findByIdAndUpdate(
      id,
      updateProfileDto,
      { new: true }
    ).exec();
  }

  
  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }


  async findByRole(role: string): Promise<User[]> {
    return this.userModel.find({ role }).exec();
  }

  
  async findActiveUsers(): Promise<User[]> {
    return this.userModel.find({ status: 'active' }).exec();
  }

  
  async updateStatus(id: string, status: string): Promise<User | null> {
    return this.userModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).exec();
  }

  
  async delete(id: string): Promise<boolean> {
    const result = await this.userModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  
  async searchUsers(query: string): Promise<User[]> {
    return this.userModel.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { ville: { $regex: query, $options: 'i' } }
      ]
    }).exec();
  }

  async getStats(): Promise<any> {
    const stats = await this.userModel.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);
    
    return stats;
  }
} 