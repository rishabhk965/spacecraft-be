import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity('theme_definitions')
export class ThemeDefinitionEntity {
  @PrimaryColumn({ type: 'varchar', length: 60 })
  key: string;

  @Column({ type: 'varchar', length: 120 })
  name: string;

  @Column({ type: 'jsonb' })
  palette: Record<string, string>;

  @Column({ type: 'jsonb' })
  layoutRules: Record<string, unknown>;

  @Column({ type: 'jsonb' })
  styleRules: Record<string, unknown>;

  @Column({ type: 'jsonb' })
  decorRules: Record<string, unknown>;

  @UpdateDateColumn()
  updatedAt: Date;
}
