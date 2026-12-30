# UniPick – Sinh Viên Mua Gì?

Website gợi ý các vật dụng giá tốt, dùng bền dành cho sinh viên (đặc biệt là sinh viên ở trọ, ký túc xá). Dự án thuộc học phần **Thương mại điện tử (COS913)**.

- **Trang web trực tuyến (GitHub Pages):** https://haidpm235414.github.io/Web-UniPick/
- **Mã nguồn GitHub:** https://github.com/haidpm235414/Web-UniPick
- **TikTok:** https://www.tiktok.com/@unipick06
- **Facebook:** https://www.facebook.com/share/1ABuqK3LZp/?mibextid=wwXIfr

> **Lưu ý quan trọng:** UniPick **không bán hàng trực tiếp** và **không yêu cầu đăng nhập/đăng ký**. Web đóng vai trò trung gian tổng hợp sản phẩm, hiển thị hình ảnh, mô tả, ưu/nhược điểm và lưu ý; nút **"Mua ngay"** sẽ chuyển người dùng sang sàn TMĐT (Shopee, TikTok Shop, Lazada…). Số liệu giá tham khảo, lượt mua và đánh giá trong bộ dữ liệu mẫu là **dữ liệu minh họa** phục vụ đồ án.

---

## 1. Tính năng nổi bật

- **Header cố định (sticky):** Luôn bám trên đầu trang khi cuộn.
- **Tìm kiếm trực tiếp (live autocomplete):** Gõ tiếng Việt có dấu hoặc không dấu (ví dụ `binh` hay `bình`), danh sách gợi ý xổ ngay dưới thanh tìm kiếm với ảnh, giá, danh mục, hỗ trợ phím mũi tên `↑ ↓ Enter Esc`.
- **Song ngữ Việt / Anh (`VI | EN`):** Chuyển đổi toàn bộ giao diện và thông tin sản phẩm, lưu lựa chọn trong trình duyệt (`localStorage`).
- **Menu Danh mục sản phẩm:** Bấm nút `Danh mục sản phẩm` dưới thanh tìm kiếm để xổ toàn bộ 8 danh mục sinh viên hay mua.
- **Bố cục 2 cột:** Cột trái có danh mục kèm số lượng, top sản phẩm **Hot – Mua nhiều** và **Đánh giá cao**; khu vực giữa hiển thị lưới sản phẩm có sắp xếp (Mới nhất, Bán chạy, Đánh giá cao, Giá thấp → cao, Giá cao → thấp) và phân trang.
- **Trang chi tiết sản phẩm:** Thư viện ảnh, thông tin giá, đánh giá, lượt bán, giới thiệu chi tiết, các **lưu ý khi mua** (Ưu điểm / Mẹo dùng / Lưu ý / Nhược điểm), nút **Mua ngay trên Shopee**, nút **Xem review trên TikTok/Facebook**, nút sao chép link, và sản phẩm liên quan.
- **Chuẩn SEO cơ bản:** Thẻ meta, Open Graph, `sitemap.xml`, `robots.txt`, dữ liệu có cấu trúc JSON-LD (`WebSite`, `Product`, `FAQPage`).

---

## 2. Công nghệ sử dụng (hoàn toàn miễn phí)

| Thành phần | Công nghệ | Lý do lựa chọn |
|---|---|---|
| Giao diện | HTML5, CSS3, JavaScript thuần | Nhẹ, dễ đọc, dễ sửa, không cần framework phức tạp |
| Cơ sở dữ liệu | **SQLite** (`database/unipick.db`) | Miễn phí, gọn nhẹ chỉ 1 file SQL duy nhất, dùng chuẩn SQL dễ học |
| Chạy SQLite trên web | **sql.js** (đã lưu sẵn trong `vendor/`) | Đọc trực tiếp file `.db` ngay trên trình duyệt, không tốn tiền thuê server/backend |
| Hosting | **GitHub Pages** | Miễn phí vĩnh viễn cho repo công khai, tự cập nhật khi `git push` |

---

## 3. Cấu trúc thư mục

```text
Web UniPick/
├── index.html          # Trang chủ & danh sách sản phẩm / tìm kiếm / lọc
├── product.html        # Trang chi tiết sản phẩm + lưu ý + nút mua ngay
├── about.html          # Trang giới thiệu & FAQ
├── contact.html        # Trang liên hệ (đang để trống chờ cập nhật)
├── 404.html            # Trang báo lỗi 404
├── robots.txt          # Hướng dẫn bot tìm kiếm
├── sitemap.xml         # Sơ đồ trang cho SEO
├── .nojekyll           # Tắt Jekyll trên GitHub Pages
├── assets/
│   ├── brand/          # Logo, logo-mark, favicon, banner-1, banner-2
│   └── img/products/   # Ảnh sản phẩm
├── css/
│   └── style.css       # Toàn bộ giao diện & responsive
├── js/
│   ├── utils.js        # Định dạng tiền VND, bỏ dấu tiếng Việt, toast...
│   ├── i18n.js         # Từ điển VI / EN
│   ├── db.js           # Truy vấn SQLite bằng sql.js (prepared statements)
│   ├── layout.js       # Header cố định, tìm kiếm live, dropdown danh mục, footer
│   ├── home.js         # Hero banner, sidebar, lưới sản phẩm, sắp xếp, phân trang
│   └── product.js      # Gallery ảnh, lưu ý, nút mua ngay, JSON-LD SEO
├── vendor/             # sql-wasm.js & sql-wasm.wasm (không phụ thuộc CDN)
├── database/
│   ├── schema.sql      # Cấu trúc bảng SQL (categories, products, product_images, product_notes)
│   ├── seed.sql        # Dữ liệu mẫu (chỉnh sửa ở đây để thêm/sửa sản phẩm)
│   └── unipick.db      # File SQLite được build từ schema.sql + seed.sql
└── scripts/
    └── build-db.js     # Script Node.js tạo lại file database/unipick.db
```

---

## 4. Hướng dẫn chạy trên máy (Local)

> **Lưu ý:** Không mở trực tiếp file `index.html` bằng cách nhấp đúp (`file://...`) vì trình duyệt sẽ chặn `fetch` file `database/unipick.db` và `vendor/sql-wasm.wasm`. Hãy chạy qua HTTP server như bên dưới.

```bash
# 1. Cài đặt công cụ dev (sql.js & http-server)
npm install

# 2. Build lại file database/unipick.db từ schema.sql + seed.sql (khi có sửa dữ liệu)
npm run build-db

# 3. Chạy server local
npm start
```

Mở trình duyệt vào: **http://localhost:8080**

---

## 5. Cách thêm hoặc sửa sản phẩm

### Cách A (Khuyên dùng – quản lý bằng Git dễ nhất)

1. Bỏ ảnh sản phẩm vào thư mục `assets/img/products/` (ví dụ `den-ngu-cute.jpg`). Nên dùng ảnh vuông `1:1`, dung lượng dưới `150 KB`.
2. Mở file `database/seed.sql` và thêm các dòng `INSERT`:
   - 1 dòng vào bảng `products` (chú ý `id` tiếp theo, ví dụ `25`).
   - 1 hoặc nhiều dòng vào bảng `product_images` (dùng đường dẫn tương đối `assets/img/products/...`).
   - 3–4 dòng vào bảng `product_notes` với `type` là `'pro'`, `'con'`, `'tip'`, hoặc `'warning'`.
3. Chạy lại lệnh build database:
   ```bash
   npm run build-db
   ```
4. Commit và push lên GitHub (xem mục 7).

### Cách B (Chỉnh trực tiếp bằng giao diện đồ họa)

1. Tải phần mềm miễn phí **DB Browser for SQLite**.
2. Mở file `database/unipick.db`.
3. Thêm/sửa dữ liệu ở các bảng `products`, `product_images`, `product_notes` → nhấn **Write Changes**.
4. *(Lưu ý: nếu sau này bạn chạy lại `npm run build-db`, file `unipick.db` sẽ bị ghi đè theo `seed.sql`. Vì vậy nhóm nên thống nhất chỉ dùng 1 cách.)*

---

## 6. Cách thêm link sản phẩm thật từ kênh TikTok

Tại thời điểm xây dựng web, kênh TikTok `@unipick06` chưa hiển thị đường link sản phẩm công khai trên bio (mục `👇 Link đồ ngon:` chưa gắn link) hay trong bài đăng duy nhất, nên dữ liệu mẫu tạm thời dùng **link tìm kiếm Shopee** theo tên từng món.

Khi nhóm gắn link sản phẩm trên TikTok / Shopee Affiliate / TikTok Shop:

1. Mở `database/seed.sql`, tìm sản phẩm tương ứng (hoặc thêm sản phẩm mới).
2. Cập nhật 3 cột sau:
   - `buy_url`: dán link sản phẩm thật (Shopee / TikTok Shop / Lazada…).
   - `buy_platform`: `'Shopee'`, `'TikTok Shop'`, hoặc `'Lazada'`.
   - `source_url`: dán link video/bài viết TikTok review sản phẩm đó.
3. Chạy `npm run build-db`, kiểm tra ở `http://localhost:8080`, rồi đẩy lên GitHub.

---

## 7. Cập nhật lên GitHub Pages

Mỗi khi chỉnh sửa code hoặc `database/unipick.db`:

```bash
git add .
git commit -m "Cap nhat san pham / giao dien"
git push
```

GitHub Pages sẽ tự động cập nhật sau khoảng 1–2 phút tại:
https://haidpm235414.github.io/Web-UniPick/

---

## 8. Quy ước nhỏ

- Tất cả đường dẫn file trong HTML/JS/DB đều dùng **đường dẫn tương đối** (không bắt đầu bằng `/`) để chạy đúng trên GitHub Pages subpath `/Web-UniPick/`.
- Thông tin liên hệ (Email, SĐT, Địa chỉ) hiện đang để `Đang cập nhật` theo yêu cầu nhóm; bạn có thể sửa trong `js/i18n.js` và `contact.html`.
