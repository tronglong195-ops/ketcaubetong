import { useMemo } from "react";
import katex from "katex";
import { clsx } from "clsx";
import type { FormulaDefinition } from "../../types/engineering";

interface FormulaBlockProps {
  formula: FormulaDefinition;
  compact?: boolean;
}

const sourceLabels: Record<FormulaDefinition["sourceType"], string> = {
  "structural-mechanics": "Cơ học kết cấu",
  "engineering-practice": "Thực hành kỹ thuật",
  "standard-reference": "Cần đối chiếu tiêu chuẩn",
  "educational-visualization": "Visualization giáo dục",
};

export function FormulaBlock({ formula, compact = false }: FormulaBlockProps) {
  const html = useMemo(
    () =>
      katex.renderToString(formula.expression, {
        throwOnError: false,
        displayMode: true,
        output: "html",
      }),
    [formula.expression],
  );

  return (
    <article className={clsx("formula-block", compact && "is-compact")}>
      <div className="formula-head">
        <span>{sourceLabels[formula.sourceType]}</span>
        <strong>{formula.title}</strong>
      </div>
      <div className="formula-expression" dangerouslySetInnerHTML={{ __html: html }} />
      {!compact && (
        <>
          <p>{formula.description}</p>
          <small>Điều kiện áp dụng: {formula.assumption}</small>
        </>
      )}
    </article>
  );
}
