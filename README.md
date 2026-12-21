# 🎄 Party Invitation - Team Google Ads

Thiệp mời Year-End Party với hiệu ứng Confetti + Nhạc nền + RSVP.

## 🚀 Deploy lên Vercel (5 phút)

### Cách 1: Deploy trực tiếp (Nhanh nhất)

1. **Tạo repo GitHub**
   - Vào github.com > New repository
   - Tên: `party-invitation`
   - Push code lên:
   ```bash
   cd party-invitation
   git init
   git add .
   git commit -m "🎄 Party invitation"
   git remote add origin https://github.com/YOUR_USERNAME/party-invitation.git
   git push -u origin main
   ```

2. **Deploy Vercel**
   - Vào [vercel.com](https://vercel.com) > Login bằng GitHub
   - Click "Add New Project"
   - Import repo `party-invitation`
   - Click "Deploy" → Xong! 🎉

3. **Lấy link share**
   - Vercel sẽ cho link dạng: `party-invitation-xxx.vercel.app`
   - Hoặc custom domain nếu muốn

---

## 👤 Gửi link cho từng người (Personalized)

Thêm `?name=TÊN` vào cuối URL để hiện tên người nhận:

```
https://your-app.vercel.app/?name=Minh
https://your-app.vercel.app/?name=Hương
https://your-app.vercel.app/?name=Trung
```

**Mẹo:** Tạo danh sách trong Excel/Sheet rồi copy-paste cho nhanh!

| Tên | Link |
|-----|------|
| Minh | https://your-app.vercel.app/?name=Minh |
| Hương | https://your-app.vercel.app/?name=Hương |
| ... | ... |

---

## ⚙️ Tuỳ chỉnh thiệp

Mở file **`config.ts`** và sửa:

```typescript
export const config = {
  teamName: "Team Google Ads",     // Tên team
  
  event: {
    date: "Thứ 4, 23/12/2026",     // Ngày
    time: "18:30",                  // Giờ (edit khi đặt bàn xong)
    venue: "Hẻm Quán 96 Chùa Hà", // Tên quán
    // ...
  },
  
  musicUrl: "/music.mp3",          // Nhạc (xem bên dưới)
  rsvpFormUrl: "",                 // Google Form (xem bên dưới)
};
```

---

## 🎵 Thêm nhạc nền

1. Tải file MP3 bài hát bạn muốn (VD: Jingle Bells)
2. Đổi tên thành `music.mp3`
3. Copy vào thư mục `public/`
4. Done! Nhạc sẽ play khi user click nút 🎵

**Gợi ý bài:**
- Jingle Bells
- We Wish You a Merry Christmas
- Last Christmas - Wham!
- All I Want for Christmas Is You

---

## 📩 Track RSVP vào Google Sheets

Khi ai đó click "Xác nhận tham dự", tên + thời gian sẽ tự động ghi vào Google Sheet!

### Bước 1: Tạo Google Sheet

1. Vào [sheets.google.com](https://sheets.google.com) → Tạo sheet mới
2. Đặt tên: `RSVP Party`
3. Ở hàng 1, ghi header: `Tên` (cột A), `Thời gian` (cột B)

### Bước 2: Tạo Google Apps Script

1. Trong Sheet, vào **Extensions → Apps Script**
2. Xóa code mặc định, dán code sau:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([data.name, data.time]);
  return ContentService.createTextOutput("OK");
}
```

3. Click **Deploy → New deployment**
4. Chọn type: **Web app**
5. Execute as: **Me**
6. Who has access: **Anyone**
7. Click **Deploy** → Copy URL

### Bước 3: Dán URL vào config.ts

```typescript
googleSheetWebhook: "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec",
```

### Bước 4: Redeploy

```bash
git add . && git commit -m "Add Sheets tracking" && git push
```

Done! Giờ mỗi khi ai confirm, tên sẽ tự động xuất hiện trong Sheet! 📊

---

## 🧪 Test local

```bash
npm install
npm run dev
```

Mở http://localhost:3000

---

## 📁 Cấu trúc

```
party-invitation/
├── config.ts          ← EDIT Ở ĐÂY
├── app/
│   ├── page.tsx       ← Trang chính
│   ├── layout.tsx
│   └── globals.css
├── public/
│   └── music.mp3      ← Đặt nhạc ở đây
└── package.json
```

---

Made with ❤️ by Tôm 🦐
