import type { Lesson } from "../../types/engineering";

export const lessons: Lesson[] = [
  {
    id: "beam-flexure-intro",
    title: "Dầm BTCT chịu uốn - đọc mô hình từ lực đến cốt thép",
    objective:
      "Hiểu quan hệ giữa tải trọng, sơ đồ nội lực, vùng kéo/nén và cách nhìn cốt thép dọc trong một dầm BTCT minh họa.",
    formulas: ["simply-supported-moment", "simply-supported-shear", "steel-area"],
    standardReferenceIds: ["beam-flexure", "beam-shear", "crack-deflection"],
    sections: [
      {
        id: "mechanics",
        title: "Cơ học kết cấu",
        body:
          "Với dầm kê hai gối chịu tải phân bố đều, nội lực dùng trong bài học được lấy từ mô hình cơ học đàn hồi cơ bản. Đây là phần phân tích kết cấu, chưa phải kiểm tra thiết kế BTCT hoàn chỉnh.",
      },
      {
        id: "reinforcement",
        title: "Tư duy về cốt thép",
        body:
          "Cốt thép dọc phía dưới trong ví dụ được tô màu nổi để giúp người học nhận ra vùng chịu kéo khi mô men dương chiếm ưu thế. Cốt đai được mô phỏng bằng các đoạn thép tròn khép kín để thể hiện vai trò chịu cắt và giữ lồng thép.",
      },
      {
        id: "standard-basis",
        title: "Cơ sở tiêu chuẩn",
        body:
          "Các chủ đề liên quan đến cấu kiện chịu uốn, chịu cắt, nứt và võng cần được đối chiếu với bản TCVN 5574:2018 chính thức. Ứng dụng không tự điền điều khoản hoặc hệ số khi chưa xác minh.",
      },
    ],
    commonMistakes: [
      "Lẫn lộn công thức cơ học nội lực với kiểm tra thiết kế BTCT theo tiêu chuẩn.",
      "Xem giá trị cover, đường kính, số thanh trong ví dụ như cấu tạo bắt buộc.",
      "Bỏ qua kiểm soát nứt, võng và cấu tạo neo nối khi chuyển từ mô hình học tập sang hồ sơ thật.",
    ],
    checklist: [
      "Xác định sơ đồ kết cấu và tổ hợp tải trọng.",
      "Phân biệt vùng chịu kéo/nén theo dấu mô men.",
      "Kiểm tra lại dữ liệu vật liệu và điều khoản tiêu chuẩn bằng bản chính thức.",
      "Đọc cốt thép trên mô hình cùng với mặt cắt và metadata.",
    ],
  },
];

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}
