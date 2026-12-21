// ========================================
// 🎄 CẤU HÌNH THIỆP MỜI - EDIT Ở ĐÂY 🎄
// ========================================

export const config = {
  // Tên team (hiển thị trên thiệp)
  teamName: "Team Google Ads",

  // Tiêu đề thiệp
  title: "YEAR-END PARTY 2026",
  subtitle: "Một năm nỗ lực — Một đêm bùng cháy!",

  // Thông tin sự kiện
  event: {
    date: "Thứ 4, 23/12/2026", // Ngày
    time: "18:30", // Giờ bắt đầu (edit khi đặt bàn xong)
    venue: "Hẻm Quán 96 Chùa Hà", // Tên địa điểm
    address: "Biệt thự D1, Làng Quốc Tế Thăng Long, Cầu Giấy, Hà Nội",
    googleMapsUrl:
      "https://maps.google.com/?q=Hẻm+Quán+96+Chùa+Hà+Cầu+Giấy+Hà+Nội",
  },

  // Chương trình (2 mục)
  agenda: [
    { icon: "🏆", text: "Tổng kết & ăn mừng thành tích" },
    { icon: "❓", text: "After party" },
  ],

  // Nhạc nền - autoplay khi vào trang
  // Đặt file music.mp3 vào thư mục public/
  musicUrl: "/music.mp3",

  // Màu sắc theme (Giáng sinh)
  theme: {
    primary: "#c41e3a", // Đỏ Giáng sinh
    secondary: "#165b33", // Xanh lá
    accent: "#f8b229", // Vàng gold
    background: "#0a0a0a", // Nền tối
  },

  // Google Sheets RSVP tracking
  // Làm theo hướng dẫn trong README để lấy URL này
  googleSheetWebhook: "https://script.google.com/macros/s/AKfycbxuqDXS0cCceUERZzk_yX9Oeyc8PT7zHwv74rXIskkdad2NNvQn4xF0YjvLs2SlTn01Mg/exec",
};
