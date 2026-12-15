/* =========================================================
   GS26 – DỮ LIỆU TIẾT MỤC
   ---------------------------------------------------------
   Cách cập nhật: dán link YouTube vào trường `youtubeUrl`
   Ví dụ:  youtubeUrl: "https://youtu.be/abcXYZ123",
   Để trống ""  => trang sẽ báo "Video đang được cập nhật".
   ========================================================= */

window.GS26_CONFIG = {
  // Video Nguồn gốc Ngày Lễ Giáng Sinh (hiển thị ngay dưới phần mở đầu)
  originVideo: {
    title: "Nguồn Gốc Ngày Lễ Giáng Sinh",
    description: "Cùng tìm hiểu nguồn gốc, lịch sử và ý nghĩa thiêng liêng của ngày Lễ Giáng Sinh.",
    youtubeUrl: "https://youtu.be/MUqQuNW_2_A"
  },
  // Đường dẫn file PDF chương trình (thay file trong thư mục assets nếu cần)
  programPdf: "assets/chuong-trinh-GS26.pdf",
  programPdfName: "Chuong-trinh-Dien-nguyen-Giang-Sinh-2026-GX-Trung-Nghia.pdf"
};

window.GS26_PARTS = [
  { key: "khai-mac",    roman: "I",   name: "Khai mạc",   tagline: "Mở đầu đêm thánh" },
  { key: "dien-nguyen", roman: "II",  name: "Diễn nguyện", tagline: "Hành trình tìm về bình an" },
  { key: "hoan-ca",     roman: "III", name: "Hoan ca",    tagline: "Mừng Chúa Giáng Sinh" }
];

window.GS26_VIDEOS = [
  /* ---------- PHẦN I. KHAI MẠC ---------- */
  {
    id: "km-01",
    part: "khai-mac",
    order: 1,
    title: "Câu chuyện Giáng Sinh",
    description: "Mở màn đêm diễn nguyện, cùng nhau trở về Bêlem để nghe lại câu chuyện Đêm Thánh.",
    youtubeUrl: "https://youtu.be/mL5ELeGeFHc"
  },
  {
    id: "km-02",
    part: "khai-mac",
    order: 2,
    title: "Hòa nhịp Giáng Sinh",
    description: "Ánh sáng, âm nhạc và niềm vui lễ hội – cộng đoàn hòa chung nhịp chào đón Chúa Hài Đồng.",
    youtubeUrl: "https://youtu.be/_f6MuwGDeSE"
  },

  /* ---------- PHẦN II. DIỄN NGUYỆN ---------- */
  {
    id: "dn-full",
    part: "dien-nguyen",
    order: 0,
    featured: true,
    title: "Full Video – Phần II. Diễn nguyện",
    description: "Xem liền mạch trọn vẹn 7 chương đêm Diễn nguyện Giáng Sinh 2026.",
    youtubeUrl: "https://youtu.be/CbpB39IsGg0"
  },
  {
    id: "dn-01",
    part: "dien-nguyen",
    order: 1,
    title: "Chương 1 & 2",
    description: "Ở nơi bình an được sinh ra · Khúc rạn vỡ của bình an – khi kiêu ngạo làm bình an rạn vỡ.",
    youtubeUrl: "https://youtu.be/9MOtG1rx1_o"
  },
  {
    id: "dn-02",
    part: "dien-nguyen",
    order: 2,
    title: "Chương 3",
    description: "Tháp Babel giữa thời đại mới – công nghệ, quyền lực, tiền bạc: Thiên Chúa ở đâu trong dự phóng của con người?",
    youtubeUrl: "https://youtu.be/ubt51uD11es"
  },
  {
    id: "dn-03",
    part: "dien-nguyen",
    order: 3,
    title: "Chương 4",
    description: "Hệ lụy của sự rạn nứt tương quan – thế giới hỗn loạn và Tháp Babel sụp đổ.",
    youtubeUrl: "https://youtu.be/DAV38YsQCC4"
  },
  {
    id: "dn-04",
    part: "dien-nguyen",
    order: 4,
    title: "Chương 5",
    description: "Khi trái tim tìm về ánh sáng – ca khúc “Trời cao hãy đổ sương xuống” (Tốp ca & múa TNTT).",
    youtubeUrl: "https://youtu.be/GJ6nVKucop4"
  },
  {
    id: "dn-05",
    part: "dien-nguyen",
    order: 5,
    title: "Chương 6",
    description: "Khai mở kỷ nguyên mới – Thiên Thần truyền tin cho Đức Maria, “Từ lúc Mẹ nói lời xin vâng”.",
    youtubeUrl: "https://youtu.be/C7jWW7H3Mxg"
  },
  {
    id: "dn-06",
    part: "dien-nguyen",
    order: 6,
    title: "Chương 7",
    description: "Nguồn bình an và hy vọng cho nhân loại – Đấng ban bình an đến, hợp xướng GLORIA (Ca đoàn Thiếu nhi).",
    youtubeUrl: "https://youtu.be/u9A9DAKHdJc"
  },

  /* ---------- PHẦN III. HOAN CA ---------- */
  {
    id: "hc-01",
    part: "hoan-ca",
    order: 1,
    title: "HC1. Last Christmas",
    description: "Tiết mục múa/nhảy của các em Chiên Con – Ấu Nhi.",
    youtubeUrl: "https://youtu.be/1MfmZV8I8Hg"
  },
  {
    id: "hc-02",
    part: "hoan-ca",
    order: 2,
    title: "HC2. Từ phương đông",
    description: "Đơn ca/Tốp ca – Cô Ngọc cùng Ca đoàn.",
    youtubeUrl: "https://youtu.be/4OxuV4RDnCQ"
  },
  {
    id: "hc-03",
    part: "hoan-ca",
    order: 3,
    title: "HC3. Đêm nay Noel về",
    description: "Hát & múa – Quý Giáo lý viên.",
    youtubeUrl: "https://youtu.be/Pi4L695SCkg"
  },
  {
    id: "hc-04",
    part: "hoan-ca",
    order: 4,
    title: "HC4. Đêm thánh huyền nhiệm",
    description: "Múa/nhảy – Hội Têrêxa.",
    youtubeUrl: "https://youtu.be/NaejwgpNHUI"
  }
];
