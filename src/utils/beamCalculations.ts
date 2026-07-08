import type { BeamCalculationInput, BeamCalculationResult, DiagramPoint } from "../types/engineering";

const steelDensityKgM3 = 7850;

export function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

export function calculateBarAreaMm2(diameterMm: number, quantity = 1): number {
  return (Math.PI * diameterMm ** 2 * quantity) / 4;
}

export function calculateSteelWeightKgPerM(diameterMm: number, quantity = 1): number {
  const areaM2 = calculateBarAreaMm2(diameterMm, quantity) * 1e-6;
  return areaM2 * steelDensityKgM3;
}

export function calculateRectangularInertiaMm4(widthMm: number, heightMm: number): number {
  return (widthMm * heightMm ** 3) / 12;
}

export function calculateBeamResponse(input: BeamCalculationInput): BeamCalculationResult {
  const spanMm = input.spanM * 1000;
  const qKnM = input.distributedLoadKnM;
  const qNPerMm = qKnM;
  const inertiaMm4 = calculateRectangularInertiaMm4(input.widthMm, input.heightMm);
  const shearMaxKn = (qKnM * input.spanM) / 2;
  const momentMaxKnM = (qKnM * input.spanM ** 2) / 8;
  const deflectionMaxMm =
    (5 * qNPerMm * spanMm ** 4) / (384 * input.concreteElasticModulusMpa * inertiaMm4);

  const diagram: DiagramPoint[] = Array.from({ length: 25 }, (_, index) => {
    const ratio = index / 24;
    const xM = input.spanM * ratio;
    const xMm = spanMm * ratio;
    const shear = qKnM * (input.spanM / 2 - xM);
    const moment = (qKnM * xM * (input.spanM - xM)) / 2;
    const deflection =
      (qNPerMm * xMm * (spanMm ** 3 - 2 * spanMm * xMm ** 2 + xMm ** 3)) /
      (24 * input.concreteElasticModulusMpa * inertiaMm4);

    return {
      x: round(xM, 2),
      shear: round(shear, 2),
      moment: round(moment, 2),
      deflection: round(-deflection, 3),
    };
  });

  return {
    shearMaxKn: round(shearMaxKn, 2),
    momentMaxKnM: round(momentMaxKnM, 2),
    inertiaMm4: round(inertiaMm4, 0),
    deflectionMaxMm: round(deflectionMaxMm, 3),
    diagram,
  };
}
