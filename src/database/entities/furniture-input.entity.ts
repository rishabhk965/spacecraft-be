import { Column, CreateDateColumn, Entity, Index, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { SpaceEntity } from './space.entity';

@Entity('furniture_inputs')
export class FurnitureInputEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => SpaceEntity, (space) => space.furnitureInputs, { onDelete: 'CASCADE' })
  space: SpaceEntity;

  @Column({ type: 'uuid' })
  @Index()
  spaceId: string;

  @Column({ type: 'varchar', length: 160 })
  label: string;

  @Column({ type: 'jsonb', default: [] })
  tags: string[];

  @Column({ type: 'varchar', length: 40, default: 'user' })
  source: 'user' | 'vision';

  @CreateDateColumn()
  createdAt: Date;
}
