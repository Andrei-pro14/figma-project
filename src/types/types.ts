export interface ProjectBoxInt {
  id: number;
  item: string;
}
export interface TextData {
  id: number;
  showInput: boolean;
  value: string;
  x: number;
  y: number;
  fontSize: number;
  rotation: number;
}

export type ShapeType =
  | "line"
  | "circle"
  | "square"
  | "arrow"
  | "triangle"
  | "star";

export interface ShapeData {
  id: string | number;
  type: ShapeType;
  x: number;
  y: number;
  width?: number;
  height?: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  rotation: number;
  radius: number;
  points: {
    lines?: number[];
    triangle?: number[];
  };
}
