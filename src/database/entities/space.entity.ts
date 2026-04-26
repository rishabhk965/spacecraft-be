import { Column, CreateDateColumn, Entity, Index, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { FurnitureInputEntity } from './furniture-input.entity';
import { ItemEntity } from './item.entity';
import { RecommendationEntity } from './recommendation.entity';
import { SceneVersionEntity } from './scene-version.entity';
import { SpaceAssetEntity } from './space-asset.entity';
import { UserEntity } from './user.entity';

@Entity('spaces')
export class SpaceEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => UserEntity, (user) => user.spaces, { onDelete: 'CASCADE' })
  user: UserEntity;

  @Column({ type: 'uuid' })
  @Index()
  userId: string;

  @Column({ type: 'varchar', length: 160 })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', length: 60, nullable: true })
  activeThemeKey: string | null;

  @OneToMany(() => SpaceAssetEntity, (asset) => asset.space)
  assets: SpaceAssetEntity[];

  @OneToMany(() => FurnitureInputEntity, (input) => input.space)
  furnitureInputs: FurnitureInputEntity[];

  @OneToMany(() => ItemEntity, (item) => item.space)
  items: ItemEntity[];

  @OneToMany(() => SceneVersionEntity, (sceneVersion) => sceneVersion.space)
  sceneVersions: SceneVersionEntity[];

  @OneToMany(() => RecommendationEntity, (recommendation) => recommendation.space)
  recommendations: RecommendationEntity[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
