import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Repository } from 'typeorm';
import { ThemeEntity } from '../../database/entities/theme.entity';
import { ThemeResponseDto } from './dto/theme-response.dto';

@Injectable()
export class ThemesService {
  constructor(
    @InjectRepository(ThemeEntity)
    private readonly themesRepository: Repository<ThemeEntity>,
  ) {}

  async list(): Promise<ThemeEntity[]> {
    return this.themesRepository.find({ order: { name: 'ASC' } });
  }

  async findById(id: string): Promise<ThemeEntity> {
    const theme = await this.themesRepository.findOne({ where: { id } });
    if (!theme) {
      throw new NotFoundException('Theme not found');
    }
    return theme;
  }

  async findByKey(key: string): Promise<ThemeEntity> {
    const theme = await this.themesRepository.findOne({ where: { key } });
    if (!theme) {
      throw new NotFoundException(`Theme '${key}' not found`);
    }
    return theme;
  }

  toResponse(theme: ThemeEntity): ThemeResponseDto {
    return plainToInstance(ThemeResponseDto, theme, { excludeExtraneousValues: true });
  }
}
