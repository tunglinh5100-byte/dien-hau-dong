# Tìm Về Cửa Đền — Game Live TikTok 60 Phút (Map 36 Điểm + Ban Lộc & Tủ ADELA)

Web game tĩnh 100% độc lập (0đ, không cần build), tách biệt hoàn toàn với hệ thống web ADELA và `daomau.adela.com.vn`.

## 1. Cơ chế chơi trọn 60 phút
- **Bản Đồ Tìm Về Cửa Đền (4 Miền tăng dần độ khó):** Miền 1 Khởi Hành (1–9 · Đuổi hình dễ) → Miền 2 Thoải Phủ (10–18 · Thổi mây thả tim) → Miền 3 Nhạc Phủ (19–27 · Văn chầu & Soi mâm lễ) → Miền 4 Đỉnh Thiêng (28–36 · Chung kết x2 điểm, Điểm 36 phá đảo).
- **Ban Lộc & Tủ Sắt ADELA giữa đường:** Giải xong mỗi cửa đền, Hành Giả được các Ngài ban 1 phần Lộc (oản lộc, trà sen, đào tiên, trầu cau...).
  - Mang **0–2 túi lộc:** Nhân vật đi nhanh nhẹ nhàng (`1,1 giây`).
  - Mang **3–4 túi lộc:** Bắt đầu nặng tay, nhân vật đi chậm lại (`2,6 giây`).
  - Mang **≥ 5 túi lộc:** Đi rất chậm (`4,2 giây`), hiện bọc lộc to và nhắc gửi tủ!
  - **Gửi vào 4 Trạm Tủ Sắt ADELA giữa đường:** Trên live khán giả bình luận `"gửi tủ"` / `"tủ adela"` (Auto TikFinity) hoặc Host Quỳnh bấm 1 nút trên `admin.html` (phím `A` trên `/host`), còn ở bản chơi đơn `play.html` thì bấm trực tiếp nút/trạm Tủ ADELA → mở popup Tủ Sắt ADELA thật nhận mã OTP giữ lộc → tay nhẹ tênh đi nhanh trở lại!

## 2. 3 Đường dẫn dùng ngay (sau khi đẩy Cloudflare Pages / GitHub Pages)
- **Màn phát TikTok LIVE 9:16 (OBS / TikTok LIVE Studio):** `/` (`index.html`) — phím `S` ẩn/hiện khung Safe Zone, `M` xem Bản đồ, `Space` mở đền/tạm dừng, `N` bước tới đền sau, `A` gửi lộc vào Tủ ADELA.
- **Bảng điều khiển riêng của Host Quỳnh:** `/admin.html` — đồng bộ 0ms, có nối Auto TikFinity (`ws://localhost:21213/`) + đầy đủ nút bấm tay dự phòng.
- **Chế độ Chơi Đơn cho khán giả sau khi tắt live:** `/play.html` — tự đi từ Điểm 1 tới 36 trên điện thoại/PC.

## 3. Nhạc nền tương ứng từng đền (Sạch bản quyền TikTok LIVE)
- Tích hợp sẵn 4 điệu nhạc ngũ cung dân tộc tự động đổi theo từng ngôi đền (Thiên Phủ · Thoải Phủ · Nhạc Phủ · Địa Phủ) trong `sound.js`.
- Muốn gắn file nhạc `.mp3` riêng cho bất kỳ ngôi đền nào chỉ cần thêm trường `"bgmUrl": "ten_file.mp3"` vào câu tương ứng trong `questions_bank.json`.
