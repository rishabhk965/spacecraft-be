import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ImpactLevel } from '../../common/interfaces/theme.interface';
import { SceneVersionEntity } from './scene-version.entity';
import { SpaceEntity } from './space.entity';

export type RecommendationStatus = 'pending' | 'accepted' | 'rejected';

@Entity('recommendations')
export class RecommendationEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => SpaceEntity, (space) => space.recommendations, { onDelete: 'CASCADE' })
  space: SpaceEntity;

  @Column({ type: 'uuid' })
  @Index()
  spaceId: string;

  @ManyToOne(() => SceneVersionEntity, (sceneVersion) => sceneVersion.recommendations, {
    onDelete: 'CASCADE',
  })
  sceneVersion: SceneVersionEntity;

  @Column({ type: 'uuid' })
  sceneVersionId: string;

  @Column({ type: 'varchar', length: 240 })
  instruction: string;

  @Column({ type: 'text' })
  reasoning: string;

  @Column({ type: 'varchar', length: 20 })
  impact: ImpactLevel;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status: RecommendationStatus;

  @Column({ type: 'jsonb', default: {} })
  payload: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
