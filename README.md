# HỒN VIỆT 3D – Next.js App Router + TypeScript + Tailwind CSS

**Không gian trải nghiệm tương tác nhằm bảo tồn và phát huy giá trị di sản văn hóa Việt Nam (Đề tài KHKT)**

---

## 🚀 Cách chạy dự án Next.js

```bash
# 1. Chạy môi trường phát triển (Development Server)
npm run dev

# 2. Mở trình duyệt tại:
# http://localhost:3000
```

---

## 🧩 Cấu trúc Module (Thiết kế tối ưu để dễ dàng mở rộng)

```text
src/
├── types/
│   └── heritage.ts                 # Định nghĩa kiểu dữ liệu TypeScript chuẩn cho Địa phương, Hiện vật, Nhiệm vụ
├── data/
│   ├── characters.ts               # 4 Nhân vật nhập vai & 6 Nhóm giá trị di sản số hóa
│   ├── provinces-taynguyen.ts      # Dữ liệu 4 tỉnh Tây Nguyên / Miền núi (Quảng Ngãi - Xơ Đăng, Gia Lai, Đắk Lắk, Lâm Đồng)
│   ├── provinces-trungbo.ts        # Dữ liệu 7 tỉnh/thành Trung Bộ (Thanh Hóa, Nghệ An, Hà Tĩnh, Huế, Quảng Trị, Đà Nẵng, Khánh Hòa)
│   ├── provinces.ts                # Điểm gom dữ liệu 11 địa phương (Chỉ cần import thêm file mới vào đây để mở rộng!)
│   └── quests.ts                   # Ngân hàng câu hỏi, Hội Bài Chòi, Đối đáp Ví Giặm, Sắp xếp quy trình & Huy hiệu
├── lib/
│   └── audio-engine.ts             # Bộ tổng hợp âm thanh di sản Web Audio API (Cồng chiêng, Đàn tranh, Kèn Saranai...)
├── context/
│   └── HeritageContext.tsx         # Quản lý trạng thái toàn cục (LocalStorage, Âm thanh, Phụ đề, Chế độ máy yếu)
├── components/
│   ├── navbar/                     # Thanh điều hướng & Banner Phụ đề âm thanh trực tiếp
│   ├── portal/                     # Khu vực 1: Cổng không gian di sản & Chọn nhân vật nhập vai
│   ├── map/                        # Khu vực 2: Bản đồ hành trình 11 địa phương tương tác
│   ├── explorer/                   # Khu vực 3: Không gian lễ hội 2.5D/3D (WASD/Chuột/D-Pad, Góc nhìn 1 & 3, Minimap)
│   ├── museum/                     # Khu vực 4: Bảo tàng 72+ hiện vật & Bộ lọc 6 nhóm giá trị số hóa
│   ├── quests/                     # Khu vực 5: 5 chế độ Thử thách Người Giữ Hồn Di Sản & Huy hiệu
│   ├── library/                    # Khu vực 6: Hồ sơ cá nhân, Đạo đức văn hóa (Mục X) & Khảo sát KHKT (Mục VIII.4)
│   ├── modals/                     # Cửa sổ xoay 360° chi tiết hiện vật
│   └── visuals/                    # Bộ vẽ vector minh họa kiến trúc & hiện vật
└── app/
    ├── globals.css
    ├── layout.tsx
    └── page.tsx
```

---

## 🛠️ Hướng dẫn mở rộng nhanh (Thêm địa phương hoặc hiện vật mới)

1. **Thêm hiện vật mới vào một tỉnh đã có**:
   - Mở [`src/data/provinces-taynguyen.ts`](src/data/provinces-taynguyen.ts) hoặc [`src/data/provinces-trungbo.ts`](src/data/provinces-trungbo.ts).
   - Thêm một phần tử vào mảng `objects` của tỉnh đó (TypeScript sẽ tự động gợi ý đầy đủ các trường `id`, `name`, `category`, `pos`, `visualType`, `soundPreset`, `sourceNote`...).
2. **Thêm địa phương thứ 12+**:
   - Thêm object `ProvinceSpace` mới vào [`src/data/provinces.ts`](src/data/provinces.ts) — Bản đồ, Không gian lễ hội 3D, Bảo tàng và Bảng tổng hợp sẽ tự động cập nhật!
