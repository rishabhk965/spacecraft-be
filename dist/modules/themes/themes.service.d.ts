import { Repository } from 'typeorm';
import { ThemeEntity } from '../../database/entities/theme.entity';
import { ThemeResponseDto } from './dto/theme-response.dto';
export declare class ThemesService {
    private readonly themesRepository;
    constructor(themesRepository: Repository<ThemeEntity>);
    list(): Promise<ThemeEntity[]>;
    findById(id: string): Promise<ThemeEntity>;
    findByKey(key: string): Promise<ThemeEntity>;
    toResponse(theme: ThemeEntity): ThemeResponseDto;
}
