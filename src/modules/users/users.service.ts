import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubscriptionEntity } from '../../database/entities/subscription.entity';
import { UserEntity } from '../../database/entities/user.entity';

interface CreateUserInput {
  email: string;
  passwordHash: string;
  name: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
    @InjectRepository(SubscriptionEntity)
    private readonly subscriptionsRepository: Repository<SubscriptionEntity>,
  ) {}

  async create(input: CreateUserInput): Promise<UserEntity> {
    const existing = await this.usersRepository.findOne({ where: { email: input.email } });
    if (existing) {
      throw new ConflictException('Email is already registered');
    }

    const [firstName, ...lastNameParts] = input.name.trim().split(' ');
    const user = await this.usersRepository.save(
      this.usersRepository.create({
        ...input,
        firstName: firstName || null,
        lastName: lastNameParts.join(' ') || null,
      }),
    );
    await this.subscriptionsRepository.save(
      this.subscriptionsRepository.create({
        userId: user.id,
        tier: 'free',
        status: 'active',
      }),
    );
    return user;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findById(id: string): Promise<UserEntity> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async getActiveTier(userId: string): Promise<'free' | 'paid'> {
    const subscription = await this.subscriptionsRepository.findOne({
      where: { userId, status: 'active' },
      order: { createdAt: 'DESC' },
    });
    return subscription?.tier ?? 'free';
  }
}
