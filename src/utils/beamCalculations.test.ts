import { describe, expect, it } from "vitest";
import {
  calculateBarAreaMm2,
  calculateBeamResponse,
  calculateRectangularInertiaMm4,
  calculateSteelWeightKgPerM,
} from "./beamCalculations";

describe("beam calculation utilities", () => {
  it("calculates circular steel area", () => {
    expect(calculateBarAreaMm2(20, 3)).toBeCloseTo(942.48, 2);
  });

  it("calculates steel weight by geometry and density", () => {
    expect(calculateSteelWeightKgPerM(20, 1)).toBeCloseTo(2.466, 3);
  });

  it("calculates rectangular inertia", () => {
    expect(calculateRectangularInertiaMm4(250, 500)).toBeCloseTo(2604166666.67, 1);
  });

  it("calculates simply supported UDL response", () => {
    const result = calculateBeamResponse({
      spanM: 6,
      distributedLoadKnM: 18,
      widthMm: 250,
      heightMm: 500,
      concreteElasticModulusMpa: 30000,
    });

    expect(result.shearMaxKn).toBe(54);
    expect(result.momentMaxKnM).toBe(81);
    expect(result.deflectionMaxMm).toBeGreaterThan(0);
    expect(result.diagram[0]?.moment).toBe(0);
    expect(result.diagram[12]?.moment).toBeCloseTo(81, 0);
  });
});
