import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import {
  ItemCategory,
  ItemDimensionsInterface,
  ItemMetaInterface,
  ItemPositionInterface,
  ItemRenderMode,
  ItemRotationInterface,
  ItemShapeType,
} from '../../common/interfaces/item.interface';
import { SpaceEntity } from './space.entity';

@Entity('items')
export class ItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => SpaceEntity, (space) => space.itemEntities, { onDelete: 'CASCADE' })
  space: SpaceEntity;

  @Column({ type: 'uuid' })
  @Index()
  spaceId: string;

  @Column({ type: 'varchar', length: 80 })
  @Index()
  type: string;

  @Column({ type: 'varchar', length: 160, nullable: true })
  name: string | null;

  @Column({ type: 'varchar', length: 60 })
  @Index()
  category: ItemCategory;

  @Column({ type: 'jsonb' })
  dimensions: ItemDimensionsInterface;

  @Column({ type: 'jsonb' })
  position: ItemPositionInterface;

  @Column({ type: 'jsonb', default: { x: 0, y: 0, z: 0, unit: 'deg' } })
  rotation: ItemRotationInterface;

  @Column({ type: 'varchar', length: 40 })
  shapeType: ItemShapeType;

  @Column({ type: 'varchar', length: 40 })
  renderMode: ItemRenderMode;

  @Column({ type: 'boolean', default: true })
  isInteractable: boolean;

  @Column({ type: 'jsonb', default: {} })
  meta: ItemMetaInterface;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
