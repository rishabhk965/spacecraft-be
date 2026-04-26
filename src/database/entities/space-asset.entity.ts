import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { SpaceEntity } from './space.entity';

export type SpaceAssetType = 'room-image' | 'reference-image' | 'generated-preview';

@Entity('space_assets')
export class SpaceAssetEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => SpaceEntity, (space) => space.assets, { onDelete: 'CASCADE' })
  space: SpaceEntity;

  @Column({ type: 'uuid' })
  @Index()
  spaceId: string;

  @Column({ type: 'varchar', length: 40 })
  assetType: SpaceAssetType;

  @Column({ type: 'varchar', length: 500 })
  storageKey: string;

  @Column({ type: 'varchar', length: 1000 })
  url: string;

  @Column({ type: 'jsonb', default: {} })
  metadata: Record<string, unknown>;

  @CreateDateColumn()
  createdAt: Date;
}
