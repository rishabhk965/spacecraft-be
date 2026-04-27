import { Column, CreateDateColumn, Entity, Index, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { SpaceEntity } from './space.entity';

export interface ThemeDesignSpecs {
  lighting: string;
  colorPalette: string[];
  texture: string;
}

@Entity('themes')
export class ThemeEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 80, unique: true })
  @Index()
  key: string;

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'text' })
  focus: string;

  @Column({ type: 'text', array: true })
  keyElements: string[];

  @Column({ type: 'jsonb' })
  designSpecs: ThemeDesignSpecs;

  @OneToMany(() => SpaceEntity, (space) => space.theme)
  spaces: SpaceEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
