import type { StandardReference } from "../../types/engineering";

const officialNote =
  "Đây là thẻ định hướng học tập. Khi dùng cho hồ sơ thật, phải đối chiếu bản TCVN 5574:2018 chính thức và tiêu chuẩn tải trọng áp dụng.";

export const tcvn5574References: StandardReference[] = [
  {
    id: "load-combination",
    standard: "TCVN 5574:2018 + tiêu chuẩn tải trọng liên quan",
    topic: "Tải trọng, tổ hợp và sơ đồ tính",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "materials",
    standard: "TCVN 5574:2018",
    topic: "Vật liệu bê tông và cốt thép",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "beam-flexure",
    standard: "TCVN 5574:2018",
    topic: "Cấu kiện chịu uốn: dầm, bản, vùng mô men dương/âm",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "beam-shear",
    standard: "TCVN 5574:2018",
    topic: "Chịu cắt, cốt đai và vùng gần gối",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "slab-flexure",
    standard: "TCVN 5574:2018",
    topic: "Sàn bê tông cốt thép: uốn, thép hai phương và cấu tạo lớp thép",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "slab-punching",
    standard: "TCVN 5574:2018",
    topic: "Kiểm tra chọc thủng và lực tập trung quanh cột",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "column-compression",
    standard: "TCVN 5574:2018",
    topic: "Cột chịu nén-uốn, độ mảnh và cấu tạo cốt dọc",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "crack-deflection",
    standard: "TCVN 5574:2018",
    topic: "Kiểm soát nứt, võng và trạng thái sử dụng",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "durability-cover",
    standard: "TCVN 5574:2018",
    topic: "Lớp bảo vệ, độ bền lâu và điều kiện môi trường",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "detailing-spacing",
    standard: "TCVN 5574:2018",
    topic: "Cấu tạo cốt thép, khoảng cách thanh, móc đai và bố trí lớp thép",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "anchorage-lap",
    standard: "TCVN 5574:2018",
    topic: "Neo, nối cốt thép và vùng nút",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
];

export function getStandardReference(id: string): StandardReference | undefined {
  return tcvn5574References.find((reference) => reference.id === id);
}
