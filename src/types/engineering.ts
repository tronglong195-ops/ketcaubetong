export type Vector3Tuple = [number, number, number];

export type StructuralType =
  | "beam"
  | "slab"
  | "column"
  | "footing"
  | "rebar"
  | "concrete"
  | "load"
  | "support"
  | "cover"
  | "diagram";

export type ReinforcementRole =
  | "top"
  | "bottom"
  | "stirrup"
  | "distribution"
  | "support"
  | "longitudinal"
  | "transverse"
  | "additional"
  | "construction";

export type VerificationStatus = "verified" | "needs-verification";

export interface StandardReference {
  id: string;
  standard: string;
  clause?: string | null;
  topic: string;
  verificationStatus: VerificationStatus;
  note?: string;
}

export interface ReinforcementBar {
  id: string;
  name: string;
  diameter: number;
  quantity: number;
  role: ReinforcementRole;
  material: string;
  description: string;
  standardBasis?: string;
  position?: string;
  length?: number;
}

export interface BeamSection {
  id: string;
  name: string;
  width: number;
  height: number;
  cover: number;
  length: number;
  concreteClass: string;
  steelGrade: string;
  note: string;
}

export interface StructuralObject {
  id: string;
  name: string;
  type: StructuralType;
  parentId?: string;
  visible: boolean;
  selectable: boolean;
  color: string;
  focusPoint: Vector3Tuple;
  metadata: Record<string, string | number>;
}

export interface LessonSection {
  id: string;
  title: string;
  body: string;
}

export interface Lesson {
  id: string;
  title: string;
  objective: string;
  sections: LessonSection[];
  formulas: string[];
  standardReferenceIds: string[];
  commonMistakes: string[];
  checklist: string[];
}

export interface FormulaDefinition {
  id: string;
  title: string;
  expression: string;
  description: string;
  sourceType: "structural-mechanics" | "engineering-practice" | "standard-reference" | "educational-visualization";
  assumption: string;
  standardReferenceId?: string;
}

export interface DiagramPoint {
  x: number;
  shear: number;
  moment: number;
  deflection: number;
}

export interface BeamCalculationInput {
  spanM: number;
  distributedLoadKnM: number;
  widthMm: number;
  heightMm: number;
  concreteElasticModulusMpa: number;
}

export interface BeamCalculationResult {
  shearMaxKn: number;
  momentMaxKnM: number;
  inertiaMm4: number;
  deflectionMaxMm: number;
  diagram: DiagramPoint[];
}
