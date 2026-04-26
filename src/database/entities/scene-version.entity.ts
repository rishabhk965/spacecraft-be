import { Column, CreateDateColumn, Entity, Index, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { SceneJsonInterface } from '../../common/interfaces/scene.interface';
import { RecommendationEntity } from './recommendation.entity';
import { SpaceEntity } from './space.entity';

@Entity('scene_versions')
export class SceneVersionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => SpaceEntity, (space) => space.sceneVersions, { onDelete: 'CASCADE' })
  space: SpaceEntity;

  @Column({ type: 'uuid' })
  @Index()
  spaceId: string;

  @Column({ type: 'int' })
  versionNumber: number;

  @Column({ type: 'varchar', length: 40 })
  source: 'ai' | 'user-edit' | 'theme' | 'recommendation';

  @Column({ type: 'jsonb' })
  sceneJson: SceneJsonInterface;

  @Column({ type: 'numeric', precision: 4, scale: 3, default: 0 })
  confidenceScore: number;

  @OneToMany(() => RecommendationEntity, (recommendation) => recommendation.sceneVersion)
  recommendations: RecommendationEntity[];

  @CreateDateColumn()
  createdAt: Date;
}
