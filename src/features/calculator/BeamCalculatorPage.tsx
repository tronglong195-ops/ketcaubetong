import { useMemo, useState } from "react";
import { InternalForceChart } from "../../components/charts/InternalForceChart";
import { FormulaBlock } from "../../components/formulas/FormulaBlock";
import { Metric } from "../../components/ui/Metric";
import { formulas } from "../../data/formulas/formulas";
import { calculateBarAreaMm2, calculateBeamResponse, calculateSteelWeightKgPerM, round } from "../../utils/beamCalculations";

export function BeamCalculatorPage() {
  const [spanM, setSpanM] = useState(6);
  const [loadKnM, setLoadKnM] = useState(18);
  const [widthMm, setWidthMm] = useState(250);
  const [heightMm, setHeightMm] = useState(500);
  const [diameterMm, setDiameterMm] = useState(20);
  const [quantity, setQuantity] = useState(3);

  const result = useMemo(
    () =>
      calculateBeamResponse({
        spanM,
        distributedLoadKnM: loadKnM,
        widthMm,
        heightMm,
        concreteElasticModulusMpa: 30000,
      }),
    [heightMm, loadKnM, spanM, widthMm],
  );

  const steelArea = calculateBarAreaMm2(diameterMm, quantity);
  const steelWeight = calculateSteelWeightKgPerM(diameterMm, quantity);

  return (
    <section className="page calculator-page">
      <div className="page-heading">
        <span className="section-kicker">Calculator</span>
        <h1>Công cụ tính nhanh dầm kê hai gối</h1>
        <p>
          Công cụ này dùng công thức cơ học kết cấu và hình học thép để học tập. Không dùng kết quả trực tiếp cho hồ sơ
          thiết kế khi chưa kiểm tra đầy đủ theo tiêu chuẩn.
        </p>
      </div>

      <div className="calculator-layout">
        <form className="technical-panel calculator-form">
          <label>
            Nhịp L (m)
            <input inputMode="decimal" value={spanM} onChange={(event) => setSpanM(Number(event.target.value) || 0)} />
          </label>
          <label>
            Tải đều q (kN/m)
            <input inputMode="decimal" value={loadKnM} onChange={(event) => setLoadKnM(Number(event.target.value) || 0)} />
          </label>
          <label>
            b (mm)
            <input inputMode="decimal" value={widthMm} onChange={(event) => setWidthMm(Number(event.target.value) || 0)} />
          </label>
          <label>
            h (mm)
            <input inputMode="decimal" value={heightMm} onChange={(event) => setHeightMm(Number(event.target.value) || 0)} />
          </label>
          <label>
            Đường kính thép d (mm)
            <input inputMode="decimal" value={diameterMm} onChange={(event) => setDiameterMm(Number(event.target.value) || 0)} />
          </label>
          <label>
            Số thanh
            <input inputMode="numeric" value={quantity} onChange={(event) => setQuantity(Number(event.target.value) || 0)} />
          </label>
        </form>

        <div className="calculator-results">
          <div className="metric-grid">
            <Metric label="Qmax" value={`${result.shearMaxKn} kN`} tone="red" />
            <Metric label="Mmax" value={`${result.momentMaxKnM} kNm`} tone="cyan" />
            <Metric label="Võng đàn hồi" value={`${result.deflectionMaxMm} mm`} tone="green" />
            <Metric label="As" value={`${round(steelArea, 1)} mm²`} tone="steel" />
            <Metric label="Thép" value={`${round(steelWeight, 2)} kg/m`} />
          </div>
          <InternalForceChart data={result.diagram} />
        </div>
      </div>

      <div className="formula-grid">
        {formulas.slice(0, 4).map((formula) => (
          <FormulaBlock key={formula.id} formula={formula} />
        ))}
      </div>
    </section>
  );
}
