import type { FormulaDefinition } from "../../types/engineering";

export const formulas: FormulaDefinition[] = [
  {
    id: "simply-supported-moment",
    title: "Mô men lớn nhất của dầm kê hai gối chịu tải đều",
    expression: "M_{max}=\\frac{qL^2}{8}",
    description: "Công thức cơ học kết cấu cho dầm đơn giản chịu tải phân bố đều q.",
    sourceType: "structural-mechanics",
    assumption: "Dầm đàn hồi tuyến tính, gối đơn giản, tải đều trên toàn nhịp.",
  },
  {
    id: "simply-supported-shear",
    title: "Lực cắt lớn nhất của dầm kê hai gối chịu tải đều",
    expression: "Q_{max}=\\frac{qL}{2}",
    description: "Công thức nội lực cơ bản để trực quan hóa sơ đồ lực cắt.",
    sourceType: "structural-mechanics",
    assumption: "Không xét tự trọng riêng nếu q đã bao gồm toàn bộ tải phân bố.",
  },
  {
    id: "rectangular-inertia",
    title: "Mô men quán tính tiết diện chữ nhật",
    expression: "I=\\frac{bh^3}{12}",
    description: "Dùng trong calculator đàn hồi minh họa, không thay thế kiểm tra BTCT.",
    sourceType: "structural-mechanics",
    assumption: "Tiết diện chữ nhật đồng nhất, chưa xét nứt và cốt thép.",
  },
  {
    id: "steel-area",
    title: "Diện tích một thanh thép tròn",
    expression: "A_s=\\frac{\\pi d^2}{4}",
    description: "Công thức hình học để tính nhanh diện tích thép.",
    sourceType: "engineering-practice",
    assumption: "Đường kính d nhập theo mm, kết quả mm².",
  },
];

export function getFormula(id: string): FormulaDefinition | undefined {
  return formulas.find((formula) => formula.id === id);
}
