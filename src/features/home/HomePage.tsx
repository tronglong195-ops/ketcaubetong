import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calculator, Cuboid, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { InternalForceChart } from "../../components/charts/InternalForceChart";
import { FormulaBlock } from "../../components/formulas/FormulaBlock";
import { Metric } from "../../components/ui/Metric";
import { formulas } from "../../data/formulas/formulas";
import { calculateBeamResponse } from "../../utils/beamCalculations";
import { HeroScene } from "../../three/scenes/HeroScene";

const demoResponse = calculateBeamResponse({
  spanM: 6,
  distributedLoadKnM: 18,
  widthMm: 250,
  heightMm: 500,
  concreteElasticModulusMpa: 30000,
});

export function HomePage() {
  return (
    <section className="home-page">
      <div className="hero-workbench">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <span className="section-kicker">Engineering Web Application</span>
          <h1>Thiết kế kết cấu bê tông cốt thép theo TCVN 5574:2018</h1>
          <p>
            Nền tảng học tập, tra cứu và trực quan hóa BTCT với mô hình 3D, cốt thép tương tác, biểu đồ nội lực, công
            thức và calculator. Dữ liệu tiêu chuẩn được tách riêng, không tự bịa điều khoản hay hệ số.
          </p>
          <div className="hero-actions">
            <Link className="primary-action" to="/lab">
              <Cuboid size={18} />
              Mở phòng thí nghiệm 3D
              <ArrowRight size={17} />
            </Link>
            <Link className="secondary-action" to="/lesson/beam-flexure-intro">
              <BookOpen size={18} />
              Học theo workflow kỹ sư
            </Link>
          </div>
          <div className="hero-disclaimer">
            <ShieldAlert size={18} />
            <span>Cần đối chiếu bản tiêu chuẩn TCVN 5574:2018 chính thức trước khi sử dụng cho hồ sơ thiết kế.</span>
          </div>
        </motion.div>
        <motion.div
          className="hero-viewport technical-panel"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
        >
          <HeroScene />
          <div className="viewport-status">
            <span>Live 3D</span>
            <strong>Frame + Slab + Rebar + Loads</strong>
          </div>
        </motion.div>
      </div>

      <div className="page home-grid">
        <div className="metric-grid">
          <Metric label="MVP slice" value="RC Beam 3D" tone="cyan" />
          <Metric label="Interaction" value="Hover / Click / Tap" tone="steel" />
          <Metric label="Mode" value="Normal / X-Ray / Rebar" />
          <Metric label="Responsive" value="Mobile BIM Viewer" tone="green" />
        </div>

        <section className="technical-panel overview-panel">
          <div>
            <span className="section-kicker">Structural Workflow</span>
            <h2>Từ tải trọng đến mô hình và kiểm tra</h2>
            <p>
              Slice đầu tiên ưu tiên chất lượng: App Shell, Responsive Shell, Hero 3D, Structural Lab, dầm BTCT có
              concrete, cốt dọc, đai, cover, X-Ray, exploded view, section cut, chart nội lực, công thức KaTeX và
              calculator.
            </p>
          </div>
          <div className="workflow-list">
            {["Chọn cấu kiện", "Đọc metadata", "Bật X-Ray", "Tăng tải", "Xem nội lực", "Đối chiếu tiêu chuẩn"].map(
              (item, index) => (
                <div key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item}</strong>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="technical-panel dashboard-panel">
          <div className="panel-title-row">
            <div>
              <span className="section-kicker">Load Simulation</span>
              <h2>Nội lực dầm kê hai gối</h2>
            </div>
            <Link to="/calculator" className="panel-link">
              <Calculator size={16} />
              Calculator
            </Link>
          </div>
          <InternalForceChart data={demoResponse.diagram} compact />
        </section>

        <section className="technical-panel formula-feature">
          <FormulaBlock formula={formulas[0]} />
        </section>
      </div>
    </section>
  );
}
