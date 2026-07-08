import type { BeamSection, StructuralObject } from "../../types/engineering";

export type StructuralModelId = "beam" | "slab" | "column";

export interface ModelMetric {
  label: string;
  value: string;
  tone?: "neutral" | "steel" | "cyan" | "green" | "red";
}

export interface PracticalCheckpoint {
  title: string;
  standardBasis: string;
  fieldNote: string;
}

export interface StructuralModelCase {
  id: StructuralModelId;
  name: string;
  title: string;
  subtitle: string;
  rootId: string;
  defaultObjectId: string;
  scenario: string;
  dimensions: string;
  material: string;
  reinforcement: string;
  loads: string;
  visualNote: string;
  metrics: ModelMetric[];
  checkpoints: PracticalCheckpoint[];
  objects: StructuralObject[];
}

export const defaultBeamSection: BeamSection = {
  id: "beam-b1",
  name: "Dầm B1 - ví dụ sàn văn phòng",
  width: 250,
  height: 500,
  cover: 25,
  length: 6000,
  concreteClass: "B25 minh họa",
  steelGrade: "CB400-V minh họa",
  note:
    "Dữ liệu minh họa để học cách đọc mô hình và đối chiếu tiêu chuẩn; không dùng trực tiếp cho hồ sơ thiết kế.",
};

const officialWarning =
  "Cần đối chiếu bản TCVN 5574:2018 chính thức, tải trọng theo hồ sơ và yêu cầu cấu tạo của dự án trước khi chốt thiết kế.";

const beamObjects: StructuralObject[] = [
  {
    id: "beam-b1",
    name: "Dầm B1",
    type: "beam",
    visible: true,
    selectable: true,
    color: "#8e969d",
    focusPoint: [0, 0, 0],
    metadata: {
      "Kịch bản": "Dầm nhịp 6 m kê hai gối, chịu tải phân bố đều từ sàn",
      "Tiết diện": "250 x 500 mm",
      "Lớp bảo vệ": "25 mm minh họa",
      "Cần kiểm tra": "Uốn, cắt, nứt, võng, neo nối và cấu tạo đai",
      "Cơ sở": "beam-flexure",
      "Ghi chú": defaultBeamSection.note,
    },
  },
  {
    id: "beam-concrete",
    name: "Thân bê tông",
    type: "concrete",
    parentId: "beam-b1",
    visible: true,
    selectable: true,
    color: "#8e969d",
    focusPoint: [0, 0.08, 0],
    metadata: {
      "Vai trò": "Vùng bê tông chịu nén/kéo trong mô hình học tập",
      "Cấp bền": defaultBeamSection.concreteClass,
      "Đọc thực tế": "Sau khi có nội lực, cần kiểm tra khả năng chịu uốn/cắt và điều kiện sử dụng",
      "Cơ sở": "materials",
    },
  },
  {
    id: "top-bars",
    name: "Thép lớp trên",
    type: "rebar",
    parentId: "beam-b1",
    visible: true,
    selectable: true,
    color: "#f36f45",
    focusPoint: [0, 0.19, 0],
    metadata: {
      "Đường kính": "2Ø16 minh họa",
      "Vai trò": "Thép chịu mô men âm vùng gối hoặc thép cấu tạo lớp trên",
      "Đối chiếu": "Hàm lượng tối thiểu, neo, nối và khoảng cách thanh",
      "Cơ sở": "anchorage-lap",
    },
  },
  {
    id: "bottom-bars",
    name: "Thép lớp dưới",
    type: "rebar",
    parentId: "beam-b1",
    visible: true,
    selectable: true,
    color: "#f36f45",
    focusPoint: [0, -0.19, 0],
    metadata: {
      "Đường kính": "3Ø20 minh họa",
      "Vai trò": "Chịu kéo ở vùng mô men dương giữa nhịp",
      "Đối chiếu": "Diện tích As yêu cầu, chiều cao làm việc h0 và neo vào gối",
      "Cơ sở": "beam-flexure",
    },
  },
  {
    id: "stirrups",
    name: "Cốt đai",
    type: "rebar",
    parentId: "beam-b1",
    visible: true,
    selectable: true,
    color: "#f5c542",
    focusPoint: [-1.6, 0, 0],
    metadata: {
      "Đường kính": "Ø8",
      "Bước đai": "a150 minh họa",
      "Vai trò": "Chịu cắt, giữ ổn định lồng thép và bó thanh dọc",
      "Đối chiếu": "Bước đai gần gối thường khống chế chặt hơn giữa nhịp",
      "Cơ sở": "beam-shear",
    },
  },
  {
    id: "cover-zone",
    name: "Lớp bảo vệ",
    type: "cover",
    parentId: "beam-b1",
    visible: true,
    selectable: true,
    color: "#39d3ff",
    focusPoint: [0, 0.24, 0.13],
    metadata: {
      "Giá trị minh họa": "25 mm",
      "Ý nghĩa": "Bảo vệ cốt thép, đảm bảo bám dính và độ bền lâu",
      "Đối chiếu": "Môi trường làm việc, cấp chống cháy và đường kính cốt thép",
      "Cơ sở": "durability-cover",
    },
  },
  {
    id: "udl-load",
    name: "Tải phân bố",
    type: "load",
    parentId: "beam-b1",
    visible: true,
    selectable: true,
    color: "#ef4444",
    focusPoint: [0, 0.55, 0],
    metadata: {
      "Loại tải": "Tải sàn truyền xuống dầm",
      "Nguồn": "Giá trị giả định trong ví dụ",
      "Đọc thực tế": "Phải tách tĩnh tải, hoạt tải và tổ hợp theo tiêu chuẩn tải trọng",
      "Cơ sở": "load-combination",
    },
  },
];

const slabObjects: StructuralObject[] = [
  {
    id: "slab-s1",
    name: "Sàn S1",
    type: "slab",
    visible: true,
    selectable: true,
    color: "#7f8b93",
    focusPoint: [0, 0, 0],
    metadata: {
      "Kịch bản": "Ô sàn 5.4 x 3.6 m, bản kê bốn cạnh, có dải âm quanh gối",
      "Chiều dày": "160 mm minh họa",
      "Cần kiểm tra": "Uốn theo phương làm việc, võng, nứt, thép phân bố và chọc thủng nếu có cột",
      "Cơ sở": "slab-flexure",
      "Ghi chú": officialWarning,
    },
  },
  {
    id: "slab-concrete",
    name: "Bản bê tông",
    type: "concrete",
    parentId: "slab-s1",
    visible: true,
    selectable: true,
    color: "#7f8b93",
    focusPoint: [0, 0.02, 0],
    metadata: {
      "Kích thước": "5400 x 3600 x 160 mm",
      "Cấp bền": "B25 minh họa",
      "Đọc thực tế": "Chiều dày sàn liên quan trực tiếp tới võng, chọc thủng và bố trí ống kỹ thuật",
      "Cơ sở": "materials",
    },
  },
  {
    id: "slab-bottom-main",
    name: "Thép dưới phương chính",
    type: "rebar",
    parentId: "slab-s1",
    visible: true,
    selectable: true,
    color: "#f36f45",
    focusPoint: [0, -0.055, 0],
    metadata: {
      "Bố trí": "Ø10a150 theo phương nhịp ngắn minh họa",
      "Vai trò": "Chịu mô men dương giữa ô sàn",
      "Đối chiếu": "As yêu cầu, khoảng cách thanh, neo vào dầm biên",
      "Cơ sở": "slab-flexure",
    },
  },
  {
    id: "slab-distribution",
    name: "Thép phân bố",
    type: "rebar",
    parentId: "slab-s1",
    visible: true,
    selectable: true,
    color: "#f5c542",
    focusPoint: [0, -0.04, 0.9],
    metadata: {
      "Bố trí": "Ø8a200 minh họa",
      "Vai trò": "Phân bố co ngót, nhiệt và hỗ trợ nứt",
      "Đối chiếu": "Hàm lượng tối thiểu, khoảng cách tối đa theo yêu cầu cấu tạo",
      "Cơ sở": "detailing-spacing",
    },
  },
  {
    id: "slab-top-bars",
    name: "Thép mũ gối",
    type: "rebar",
    parentId: "slab-s1",
    visible: true,
    selectable: true,
    color: "#ff8a50",
    focusPoint: [-1.95, 0.08, 0],
    metadata: {
      "Bố trí": "Dải thép lớp trên gần gối/dầm biên",
      "Vai trò": "Chịu mô men âm tại vùng liên kết",
      "Đối chiếu": "Chiều dài vươn, neo và vùng cắt thép",
      "Cơ sở": "anchorage-lap",
    },
  },
  {
    id: "slab-punching-zone",
    name: "Vùng kiểm tra chọc thủng",
    type: "diagram",
    parentId: "slab-s1",
    visible: true,
    selectable: true,
    color: "#39d3ff",
    focusPoint: [0, 0.12, 0],
    metadata: {
      "Vị trí": "Chu vi kiểm tra quanh cột giữa ô",
      "Ý nghĩa": "Không chỉ tính thép uốn; sàn phẳng cần kiểm tra lực tập trung quanh cột",
      "Cơ sở": "slab-punching",
    },
  },
  {
    id: "slab-load",
    name: "Hoạt tải sàn",
    type: "load",
    parentId: "slab-s1",
    visible: true,
    selectable: true,
    color: "#ef4444",
    focusPoint: [0, 0.45, 0],
    metadata: {
      "Loại tải": "Tải phân bố trên diện tích",
      "Ví dụ": "Văn phòng, hành lang hoặc kho nhẹ cần lấy theo công năng thật",
      "Cơ sở": "load-combination",
    },
  },
];

const columnObjects: StructuralObject[] = [
  {
    id: "column-c1",
    name: "Cột C1",
    type: "column",
    visible: true,
    selectable: true,
    color: "#8b949e",
    focusPoint: [0, 1.55, 0],
    metadata: {
      "Kịch bản": "Cột tầng điển hình 300 x 300 mm, cao 3.2 m",
      "Tải": "Nén đúng tâm kèm mô men lệch tâm minh họa",
      "Cần kiểm tra": "Nén-uốn, độ mảnh, cốt dọc, cốt đai và neo nối tại nút",
      "Cơ sở": "column-compression",
      "Ghi chú": officialWarning,
    },
  },
  {
    id: "column-concrete",
    name: "Thân cột bê tông",
    type: "concrete",
    parentId: "column-c1",
    visible: true,
    selectable: true,
    color: "#8b949e",
    focusPoint: [0, 1.55, 0],
    metadata: {
      "Tiết diện": "300 x 300 mm",
      "Chiều cao tầng": "3200 mm",
      "Đọc thực tế": "Cột hiếm khi chỉ chịu nén đúng tâm; cần xét tổ hợp N-M",
      "Cơ sở": "column-compression",
    },
  },
  {
    id: "column-longitudinal",
    name: "Thép dọc cột",
    type: "rebar",
    parentId: "column-c1",
    visible: true,
    selectable: true,
    color: "#f36f45",
    focusPoint: [0.11, 1.6, 0.11],
    metadata: {
      "Bố trí": "8Ø18 minh họa",
      "Vai trò": "Chịu nén-uốn và đảm bảo khả năng biến dạng",
      "Đối chiếu": "Hàm lượng thép, khoảng cách thanh, neo nối tại vùng nút",
      "Cơ sở": "column-compression",
    },
  },
  {
    id: "column-ties",
    name: "Cốt đai cột",
    type: "rebar",
    parentId: "column-c1",
    visible: true,
    selectable: true,
    color: "#f5c542",
    focusPoint: [0, 0.6, 0],
    metadata: {
      "Bố trí": "Ø8a150 minh họa",
      "Vai trò": "Giữ ổn định thép dọc, bó lõi bê tông và chống phình",
      "Đối chiếu": "Bước đai vùng đầu cột, vùng nối thép và nút khung",
      "Cơ sở": "detailing-spacing",
    },
  },
  {
    id: "column-axial-load",
    name: "Tải nén N",
    type: "load",
    parentId: "column-c1",
    visible: true,
    selectable: true,
    color: "#ef4444",
    focusPoint: [0, 3.55, 0],
    metadata: {
      "Loại tải": "Nén dọc trục và mô men lệch tâm minh họa",
      "Đọc thực tế": "Lấy từ phân tích khung, tổ hợp tải và lệch tâm tối thiểu",
      "Cơ sở": "load-combination",
    },
  },
  {
    id: "column-node-zone",
    name: "Vùng nút dầm-cột",
    type: "diagram",
    parentId: "column-c1",
    visible: true,
    selectable: true,
    color: "#39d3ff",
    focusPoint: [0, 2.9, 0],
    metadata: {
      "Ý nghĩa": "Vùng neo thép dầm, nối thép cột và đai tăng cường",
      "Đọc thực tế": "Chi tiết nút thường quyết định tính thi công của bản vẽ",
      "Cơ sở": "anchorage-lap",
    },
  },
];

export const structuralModels: StructuralModelCase[] = [
  {
    id: "beam",
    name: "Dầm",
    title: "Dầm BTCT B1 - ví dụ uốn/cắt",
    subtitle: "Đọc từ tải sàn, sơ đồ nội lực, thép kéo, cốt đai đến checklist TCVN.",
    rootId: "beam-b1",
    defaultObjectId: "beam-b1",
    scenario: "Dầm kê hai gối nhịp 6 m nhận tải phân bố đều từ ô sàn văn phòng.",
    dimensions: "L = 6000 mm, b x h = 250 x 500 mm",
    material: "B25, CB400-V, CB240-T minh họa",
    reinforcement: "3Ø20 dưới, 2Ø16 trên, Ø8a150 đai minh họa",
    loads: "q thay đổi theo slider để xem Q/M/võng đàn hồi",
    visualNote: "Bật X-Ray để thấy thép chịu kéo; chọn cốt đai để đọc kiểm tra cắt gần gối.",
    metrics: [
      { label: "Nhịp", value: "6.0 m", tone: "cyan" },
      { label: "Tiết diện", value: "250 x 500" },
      { label: "Thép chính", value: "3Ø20", tone: "steel" },
    ],
    checkpoints: [
      {
        title: "Nội lực thiết kế",
        standardBasis: "Tải trọng, tổ hợp và sơ đồ làm việc phải xác định trước khi tính As.",
        fieldNote: "Không lấy q minh họa làm q thiết kế; q thật đến từ tĩnh tải, hoạt tải và tổ hợp.",
      },
      {
        title: "Khả năng chịu uốn/cắt",
        standardBasis: "Đối chiếu điều kiện chịu uốn, chịu cắt và bố trí cốt đai theo TCVN 5574:2018.",
        fieldNote: "Vùng gần gối thường cần nhìn riêng vì lực cắt lớn và neo thép dọc khó thi công.",
      },
      {
        title: "Trạng thái sử dụng",
        standardBasis: "Kiểm soát nứt, võng và cấu tạo neo nối trước khi xuất bản vẽ.",
        fieldNote: "Một dầm đủ cường độ vẫn có thể không ổn nếu võng/nứt hoặc thép quá dày.",
      },
    ],
    objects: beamObjects,
  },
  {
    id: "slab",
    name: "Sàn",
    title: "Sàn BTCT S1 - ví dụ thép hai phương",
    subtitle: "Mô hình ô sàn có thép dưới, thép phân bố, thép mũ và vùng kiểm tra chọc thủng.",
    rootId: "slab-s1",
    defaultObjectId: "slab-s1",
    scenario: "Ô sàn 5.4 x 3.6 m kê bốn cạnh, có cột giữa để minh họa kiểm tra lực tập trung.",
    dimensions: "5400 x 3600 x 160 mm",
    material: "B25, CB400-V minh họa",
    reinforcement: "Ø10a150 phương chính, Ø8a200 phân bố, thép mũ gối minh họa",
    loads: "Tải diện tích theo công năng: văn phòng, hành lang, kho nhẹ...",
    visualNote: "Nhìn lớp dưới để hiểu mô men dương; nhìn dải trên quanh gối/cột để hiểu mô men âm.",
    metrics: [
      { label: "Ô sàn", value: "5.4 x 3.6", tone: "cyan" },
      { label: "Chiều dày", value: "160 mm" },
      { label: "Thép chính", value: "Ø10a150", tone: "steel" },
    ],
    checkpoints: [
      {
        title: "Chiều dày và độ võng",
        standardBasis: "Đối chiếu điều kiện trạng thái sử dụng, nhịp tính toán và độ cứng làm việc.",
        fieldNote: "Sàn quá mỏng dễ võng, nứt và rung dù lượng thép uốn có vẻ đủ.",
      },
      {
        title: "Bố trí thép theo phương",
        standardBasis: "Kiểm tra thép chịu lực, thép phân bố, khoảng cách thanh và neo vào dầm/cột.",
        fieldNote: "Trên bản vẽ cần tách rõ lớp trên/lớp dưới để đội thi công không đảo lớp.",
      },
      {
        title: "Chọc thủng quanh cột",
        standardBasis: "Với sàn phẳng hoặc tải tập trung, phải xét chu vi kiểm tra quanh cột.",
        fieldNote: "Đây là lỗi dễ bị bỏ qua khi chỉ nhìn sơ đồ uốn một phương.",
      },
    ],
    objects: slabObjects,
  },
  {
    id: "column",
    name: "Cột",
    title: "Cột BTCT C1 - ví dụ nén-uốn",
    subtitle: "Mô hình cột tầng điển hình với thép dọc, đai, tải nén và vùng nút dầm-cột.",
    rootId: "column-c1",
    defaultObjectId: "column-c1",
    scenario: "Cột 300 x 300 mm cao 3.2 m, nhận tải từ dầm/sàn và mô men lệch tâm.",
    dimensions: "H = 3200 mm, tiết diện 300 x 300 mm",
    material: "B25, CB400-V, CB240-T minh họa",
    reinforcement: "8Ø18 dọc, Ø8a150 đai minh họa",
    loads: "N và M lấy từ tổ hợp phân tích khung",
    visualNote: "Bật Rebar để thấy thép dọc và đai; chọn vùng nút để xem vấn đề neo nối.",
    metrics: [
      { label: "Chiều cao", value: "3.2 m", tone: "cyan" },
      { label: "Tiết diện", value: "300 x 300" },
      { label: "Thép dọc", value: "8Ø18", tone: "steel" },
    ],
    checkpoints: [
      {
        title: "Nén-uốn và độ mảnh",
        standardBasis: "Cột phải xét đồng thời lực nén, mô men, chiều dài tính toán và lệch tâm.",
        fieldNote: "Đừng kiểm tra cột như cấu kiện chỉ chịu nén đúng tâm nếu khung có mô men.",
      },
      {
        title: "Cấu tạo đai",
        standardBasis: "Đối chiếu bước đai, móc đai, vùng nối thép và vùng đầu cột theo yêu cầu cấu tạo.",
        fieldNote: "Bước đai tại vùng nút/đầu cột thường là nơi bản vẽ cần ghi rõ nhất.",
      },
      {
        title: "Neo nối tại nút",
        standardBasis: "Neo thép dầm, nối thép cột và mật độ thép trong nút cần kiểm tra thi công.",
        fieldNote: "Một phương án tính đủ nhưng không lắp được thép ở nút vẫn là phương án xấu.",
      },
    ],
    objects: columnObjects,
  },
];

export const structuralObjects: StructuralObject[] = structuralModels.flatMap((model) => model.objects);

export function parseStructuralModelId(value: string | null | undefined): StructuralModelId {
  return value === "slab" || value === "column" ? value : "beam";
}

export function getStructuralModel(id: StructuralModelId): StructuralModelCase {
  return structuralModels.find((model) => model.id === id) ?? structuralModels[0];
}

export function getObjectsForModel(id: StructuralModelId): StructuralObject[] {
  return getStructuralModel(id).objects;
}

export function findStructuralObject(id: string): StructuralObject | undefined {
  return structuralObjects.find((object) => object.id === id);
}
