import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Calculator, Cuboid, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { InternalForceChart } from "../../components/charts/InternalForceChart";
import { FormulaBlock } from "../../components/formulas/FormulaBlock";
import { Metric } from "../../components/ui/Metric";
import { formulas } from "../../data/formulas/formulas";
import { structuralModels } from "../../data/models/beamModel";
import { HeroScene } from "../../three/scenes/HeroScene";
import { calculateBeamResponse } from "../../utils/beamCalculations";

const demoResponse = calculateBeamResponse({
  spanM: 6,
  distributedLoadKnM: 18,
  widthMm: 250,
  heightMm: 500,
  concreteElasticModulusMpa: 30000,
});

const workflowItems = [
  "Xác định tải và sơ đồ tính",
  "Đọc vùng kéo/nén",
  "Bật X-Ray cốt thép",
  "So uốn, cắt, nứt, võng",
  "Kiểm tra neo nối",
  "Rà khả năng thi công",
];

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
            Ứng dụng học và kiểm tra nhanh BTCT bằng mô hình 3D tương tác: dầm, sàn, cột, cốt thép, tải trọng, biểu đồ nội
            lực, checklist tiêu chuẩn và ví dụ thực tế để đọc bản vẽ rõ hơn.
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
            <span>Các số liệu là ví dụ học tập. Khi làm hồ sơ thật phải đối chiếu bản TCVN 5574:2018 chính thức và tải trọng dự án.</span>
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
            <strong>Dầm + Sàn + Cột + Rebar</strong>
          </div>
        </motion.div>
      </div>

      <div className="page home-grid">
        <div className="metric-grid">
          <Metric label="Cấu kiện 3D" value="Dầm / Sàn / Cột" tone="cyan" />
          <Metric label="Tiêu chuẩn" value="TCVN checklist" tone="steel" />
          <Metric label="Tương tác" value="X-Ray / Exploded" />
          <Metric label="Thực hành" value="Ví dụ thi công" tone="green" />
        </div>

        <section className="technical-panel case-library-panel">
          <div className="panel-title-row">
            <div>
              <span className="section-kicker">Ví dụ trực quan</span>
              <h2>Chọn cấu kiện để học đúng vấn đề thực tế</h2>
            </div>
            <Link to="/lab" className="panel-link">
              <Cuboid size={16} />
              Mở Lab
            </Link>
          </div>
          <div className="case-card-grid">
            {structuralModels.map((model) => (
              <Link
                key={model.id}
                className="case-card"
                to={model.id === "beam" ? "/lab" : `/lab?model=${model.id}`}
              >
                <span>{model.name}</span>
                <h3>{model.title}</h3>
                <p>{model.scenario}</p>
                <strong>{model.reinforcement}</strong>
              </Link>
            ))}
          </div>
        </section>

        <section className="technical-panel overview-panel">
          <div>
            <span className="section-kicker">Structural Workflow</span>
            <h2>Từ tải trọng đến mô hình và kiểm tra</h2>
            <p>
              App không chỉ hiển thị một khối bê tông. Mỗi đối tượng 3D có metadata: vai trò chịu lực, cấu tạo thép, điều cần
              đối chiếu với tiêu chuẩn và lỗi thường gặp khi chuyển sang bản vẽ thi công.
            </p>
          </div>
          <div className="workflow-list">
            {workflowItems.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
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
