export const ITEM_CATEGORIES = [
  'furniture',
  'room-structure',
  'decor',
  'utility',
  'fixture',
] as const;

export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

export const ITEM_SHAPE_TYPES = ['box', 'cylinder', 'sphere', 'custom-mesh'] as const;

export type ItemShapeType = (typeof ITEM_SHAPE_TYPES)[number];

export const ITEM_RENDER_MODES = ['primitive', 'mesh-placeholder', 'lod-model'] as const;

export type ItemRenderMode = (typeof ITEM_RENDER_MODES)[number];

export const ITEM_ROTATION_UNITS = ['deg', 'rad'] as const;

export type ItemRotationUnit = (typeof ITEM_ROTATION_UNITS)[number];

export const ITEM_DIMENSION_UNITS = ['m', 'cm'] as const;

export type ItemDimensionUnit = (typeof ITEM_DIMENSION_UNITS)[number];

export interface ItemDimensionsInterface {
  width: number;
  height: number;
  depth: number;
  unit: ItemDimensionUnit;
}

export interface ItemPositionInterface {
  x: number;
  y: number;
  z: number;
  unit: ItemDimensionUnit;
}

export interface ItemRotationInterface {
  x: number;
  y: number;
  z: number;
  unit: ItemRotationUnit;
}

export interface ItemRenderMetadataInterface {
  shapeType: ItemShapeType;
  renderMode: ItemRenderMode;
  isInteractable: boolean;
}

export interface ItemMaterialInterface {
  color?: string;
  finish?: 'matte' | 'gloss' | 'fabric' | 'wood' | 'metal';
  textureKey?: string;
}

export interface ItemMetaInterface {
  description?: string;
  grouping?: string;
  layoutHints?: string[];
  material?: ItemMaterialInterface;
  physics?: Record<string, string | number | boolean>;
  llm?: {
    provider?: string;
    confidence?: number;
    promptVersion?: string;
  };
  [key: string]: unknown;
}

export interface ItemDefinitionInterface {
  type: string;
  name?: string | null;
  category: ItemCategory;
  dimensions: ItemDimensionsInterface;
  position: ItemPositionInterface;
  rotation: ItemRotationInterface;
  shapeType: ItemShapeType;
  renderMode: ItemRenderMode;
  isInteractable: boolean;
  meta: ItemMetaInterface;
}
