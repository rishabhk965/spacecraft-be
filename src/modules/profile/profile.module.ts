import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PasswordVerificationEntity } from '../../database/entities/password-verification.entity';
import { UserEntity } from '../../database/entities/user.entity';
import { AuthModule } from '../auth/auth.module';
import { UsersModule } from '../users/users.module';
import { ProfileController } from './profile.controller';
import { ProfileMailerService } from './profile-mailer.service';
import { ProfileService } from './profile.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, PasswordVerificationEntity]), AuthModule, UsersModule],
  controllers: [ProfileController],
  providers: [ProfileService, ProfileMailerService],
})
export class ProfileModule {}
