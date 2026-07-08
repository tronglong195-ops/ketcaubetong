import type { Lesson } from "../../types/engineering";

export const lessons: Lesson[] = [
  {
    id: "beam-flexure-intro",
    title: "BTCT thực hành: đọc dầm, sàn, cột từ mô hình đến tiêu chuẩn",
    objective:
      "Nắm workflow kỹ sư khi đọc một cấu kiện BTCT: xác định sơ đồ làm việc, tải trọng, nội lực, bố trí thép, điều kiện sử dụng và checklist đối chiếu TCVN 5574:2018.",
    formulas: ["simply-supported-moment", "simply-supported-shear", "steel-area"],
    standardReferenceIds: [
      "load-combination",
      "materials",
      "beam-flexure",
      "beam-shear",
      "slab-flexure",
      "slab-punching",
      "column-compression",
      "crack-deflection",
      "durability-cover",
      "detailing-spacing",
      "anchorage-lap",
    ],
    sections: [
      {
        id: "workflow",
        title: "Workflow thực tế trước khi tính thép",
        body:
          "Một cấu kiện không bắt đầu từ công thức As. Kỹ sư phải xác định công năng, tải trọng, sơ đồ truyền lực, nhịp tính toán, điều kiện liên kết và tổ hợp bất lợi. Sau đó mới đọc biểu đồ N-Q-M, xác định vùng kéo/nén và chọn mô hình kiểm tra theo TCVN 5574:2018.",
      },
      {
        id: "beam-practice",
        title: "Dầm: đừng chỉ nhìn mô men giữa nhịp",
        body:
          "Với dầm kê hai gối chịu tải đều, mô men dương lớn nhất thường ở giữa nhịp, nhưng lực cắt lớn ở gần gối. Vì vậy ví dụ 3D tách thép dưới, thép trên và cốt đai để người học nhìn được ba câu hỏi khác nhau: uốn đủ chưa, cắt đủ chưa, neo và đai gần gối có thi công được không.",
      },
      {
        id: "slab-practice",
        title: "Sàn: lớp thép và phương làm việc phải đọc trực quan",
        body:
          "Sàn không nên hiểu như một dầm bẹt đơn giản. Cần phân biệt phương chịu lực chính, thép phân bố, thép lớp trên tại gối/cột, chiều dày sàn và điều kiện võng/nứt. Với sàn phẳng hoặc vùng có cột, kiểm tra chọc thủng là một bước riêng, không được gộp chung vào kiểm tra uốn.",
      },
      {
        id: "column-practice",
        title: "Cột: kiểm tra nén-uốn và cấu tạo nút",
        body:
          "Cột trong khung bê tông thường chịu đồng thời lực nén và mô men, không nên kiểm tra như thanh nén đúng tâm. Ngoài thép dọc, cốt đai tại đầu cột, vùng nối thép và nút dầm-cột quyết định lớn tới khả năng thi công và độ an toàn của chi tiết.",
      },
      {
        id: "standard-basis",
        title: "Đọc tiêu chuẩn theo checklist thay vì học thuộc rời rạc",
        body:
          "Ứng dụng cố ý không tự ghi số điều khoản hoặc giới hạn cụ thể khi chưa gắn bản tiêu chuẩn chính thức. Thay vào đó, mỗi đối tượng 3D có thẻ 'Cơ sở' để nhắc người học đối chiếu đúng nhóm vấn đề: vật liệu, tải trọng, uốn, cắt, chọc thủng, nứt-võng, lớp bảo vệ, khoảng cách thanh và neo nối.",
      },
      {
        id: "drawing-review",
        title: "Checklist khi chuyển sang bản vẽ thi công",
        body:
          "Sau khi tính đủ cường độ, vẫn phải rà lại lớp bảo vệ, khoảng hở giữa thanh, đường kính uốn móc, chiều dài neo/nối, vị trí cắt thép, vùng đai dày và khả năng đặt thép tại nút. Nhiều lỗi bản vẽ không nằm ở công thức mà nằm ở chỗ thép không lắp được ngoài công trường.",
      },
    ],
    commonMistakes: [
      "Lấy số trong ví dụ minh họa làm luôn số thiết kế mà không có tải trọng, tổ hợp và sơ đồ tính thật.",
      "Chỉ tính mô men uốn nhưng bỏ qua lực cắt, nứt, võng, neo nối và cấu tạo đai.",
      "Đảo lớp thép sàn: thép mũ gối/lớp trên bị hiểu nhầm thành thép dưới giữa ô.",
      "Kiểm tra cột như nén đúng tâm trong khi mô hình khung tạo ra mô men và lệch tâm.",
      "Bản vẽ đủ thép trên giấy nhưng không kiểm tra khoảng hở, lớp bảo vệ và khả năng thi công tại nút.",
    ],
    checklist: [
      "Xác định công năng, tải trọng và tổ hợp trước khi đọc nội lực.",
      "Chọn sơ đồ làm việc và vùng bất lợi của từng cấu kiện.",
      "Đối chiếu vật liệu, uốn, cắt, nứt, võng, chọc thủng hoặc nén-uốn theo đúng nhóm tiêu chuẩn.",
      "Rà lại cấu tạo: lớp bảo vệ, khoảng cách thanh, móc đai, neo nối và vùng cắt thép.",
      "So mô hình 3D với bản vẽ mặt bằng/mặt cắt để tránh nhầm lớp thép khi thi công.",
    ],
  },
];

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id);
}
