import type { StandardReference } from "../../types/engineering";

const officialNote =
  "Cần đối chiếu bản tiêu chuẩn TCVN 5574:2018 chính thức trước khi dùng cho hồ sơ thiết kế.";

export const tcvn5574References: StandardReference[] = [
  {
    id: "beam-flexure",
    standard: "TCVN 5574:2018",
    topic: "Cấu kiện chịu uốn",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "beam-shear",
    standard: "TCVN 5574:2018",
    topic: "Cấu kiện chịu cắt và bố trí cốt đai",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "crack-deflection",
    standard: "TCVN 5574:2018",
    topic: "Kiểm soát nứt và võng",
    clause: null,
    verificationStatus: "needs-verification",
    note: officialNote,
  },
  {
    id: "anchorage-lap",
    standard: "TCVN 5574:2018",
    topic: "Neo và nối cốt thép",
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
];

export function getStandardReference(id: string): StandardReference | undefined {
  return tcvn5574References.find((reference) => reference.id === id);
}
