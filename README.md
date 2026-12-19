# Hải Âu Travel — Website Du Lịch Demo

> **Lưu ý quan trọng:** Đây là **trang web mẫu (demo)** — toàn bộ nội dung, lịch trình, giá tour, số điện thoại (`1900 xxxxxx`) và email (`lienhe@nklamweb.com`) chỉ mang tính minh họa và là sản phẩm của **[NK làm web](https://nklamweb.com)**.

Website demo trực tiếp: **https://haiau-travel.nklamweb.com**

---

## 1. Tổng quan dự án

**Hải Âu Travel** là mẫu website du lịch và đặt giữ chỗ tour hiện đại dành cho đơn vị lữ hành trong nước & quốc tế, được thiết kế theo phong cách biên tập (Modern Editorial & Discovery) với trải nghiệm mượt mà trên cả máy tính và điện thoại.

Mọi trang đều hiển thị thanh thông báo bản quyền demo `.demo-notice` ở đầu trang cùng bộ nhận diện đồng bộ của **[NK làm web](https://nklamweb.com)**.

---

## 2. Các trang & tính năng chính

- **Trang chủ (`/`):**
  - Banner Hero toàn chiều rộng kết hợp thanh tìm kiếm hành trình (điểm đến, thời lượng, mức giá) với custom selectbox hoạt động thực tế.
  - Lưới điểm đến nổi bật bất đối xứng, danh sách tour được yêu thích, ưu điểm thương hiệu, banner ưu đãi, cảm nhận khách hàng và cẩm nang du lịch.
- **Danh sách tour (`/tour`):**
  - Tìm kiếm theo từ khóa, lọc theo khu vực (Trong nước / Nước ngoài), điểm khởi hành, số ngày, thanh trượt mức giá, sắp xếp giá/nổi bật và phân trang.
  - Hỗ trợ drawer bộ lọc mượt mà trên di động và đồng bộ tham số URL (`?q=...&region=...`).
- **Chi tiết tour (`/tour/[slug]`):**
  - Thư viện ảnh điểm đến kèm lightbox xem ảnh lớn, bảng chọn ngày khởi hành cập nhật giá tự động, lịch trình chi tiết từng ngày (accordion), thông tin bao gồm / hoàn hủy, đánh giá thực tế và form đặt giữ chỗ tính tổng tiền theo số lượng người lớn & trẻ em.
- **Xác nhận đặt tour (`/xac-nhan-dat-tour`):**
  - Hiển thị mã giữ chỗ, thông tin hành khách, tóm tắt tour & tổng chi phí từ form đặt tour, kèm các bước xử lý tiếp theo.
- **Cẩm nang du lịch (`/cam-nang`) & Chi tiết bài viết (`/cam-nang/[slug]`):**
  - Lọc theo chuyên mục, tìm kiếm bài viết, xem thêm bài viết; trang chi tiết có mục lục dính (sticky TOC), lưu bài viết, sao chép liên kết, gợi ý tour liên quan và danh sách bài viết cùng chủ đề.
- **Giới thiệu (`/gioi-thieu`) & Liên hệ tư vấn (`/lien-he`):**
  - Câu chuyện thương hiệu, con số nổi bật, đội ngũ điều hành, hệ thống văn phòng, form gửi yêu cầu tư vấn và phần câu hỏi thường gặp (FAQ).

---

## 3. Công nghệ & Tối ưu

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + font `Be Vietnam Pro` (`next/font/google`)
- **Animation & Icons:** `motion/react` (tôn trọng `prefers-reduced-motion`) & `lucide-react`
- **Tối ưu hình ảnh & tốc độ:**
  - Ảnh WebP chuẩn `@3x` kèm ảnh xem trước mờ siêu nhẹ (LQIP blur placeholder) tự động cho toàn bộ ảnh.
  - Tự động nhận diện ảnh đã cache, kích thước `sizes` khớp từng khung hiển thị và trì hoãn dựng khung (`content-visibility: auto`) cho các phần dưới màn hình.
  - Chế độ kép trong `next.config.ts`: giữ nguyên Next.js Image Optimization khi chạy dev/server, và chuyển sang `output: "export"` + `trailingSlash: true` + custom image loader (`lib/image-loader.ts`) khi build xuất tĩnh với `GITHUB_PAGES=true`.

---

## 4. Hướng dẫn chạy Local

Yêu cầu môi trường: **Node.js 20+** và **npm**.

```bash
# 1. Cài đặt thư viện
npm install

# 2. Chạy server phát triển tại http://localhost:3000
npm run dev

# 3. Kiểm tra lỗi cú pháp & ESLint
npm run lint

# 4. Build chế độ Next.js tiêu chuẩn
npm run build

# 5. Build xuất tĩnh ra thư mục out/ (dành cho GitHub Pages)
npm run build:gh-pages
```

---

## 5. Hướng dẫn Deploy lên GitHub Pages & Cấu hình Cloudflare DNS

Dự án đã được cấu hình sẵn:
- `.github/workflows/deploy.yml` (tự động build & deploy mỗi khi push lên nhánh `main`).
- `CNAME` và `public/CNAME` chứa tên miền thuần `haiau-travel.nklamweb.com`.
- `public/.nojekyll` giúp GitHub Pages phục vụ đầy đủ thư mục `_next/`.

### Bước 1: Bật GitHub Pages trên Repository
1. Push toàn bộ mã nguồn lên nhánh `main` của GitHub repository.
2. Vào **Settings → Pages → Build and deployment**:
   - Mục **Source**, chọn **GitHub Actions**.
3. Mở tab **Actions** và chờ workflow **Deploy Hải Âu Travel to GitHub Pages** hoàn tất (trạng thái xanh).

### Bước 2: Trỏ DNS trên Cloudflare
1. Đăng nhập **Cloudflare Dashboard**, chọn tên miền `nklamweb.com` → mục **DNS → Records**.
2. Thêm bản ghi mới:
   - **Type:** `CNAME`
   - **Name:** `haiau-travel`
   - **Target:** `<ten-tai-khoan-github>.github.io` *(ví dụ: `ngockiem.github.io`)*
   - **Proxy status:** **Tắt Proxy (DNS only — biểu tượng đám mây xám)** trong bước xác thực để GitHub Pages kiểm tra DNS và cấp chứng chỉ SSL Let's Encrypt thành công.
   - **TTL:** Auto

### Bước 3: Xác thực tên miền & bật Enforce HTTPS
1. Quay lại **GitHub → Settings → Pages → Custom domain**.
2. Kiểm tra ô tên miền hiển thị `haiau-travel.nklamweb.com` (được tự động nhận từ file `CNAME`) và đợi thông báo **DNS check successful**.
3. Sau khi chứng chỉ TLS/SSL được cấp (thường mất 5–15 phút), tích chọn **Enforce HTTPS**.
4. Truy cập `https://haiau-travel.nklamweb.com` để kiểm tra. *(Lưu ý: chỉ bật lại Cloudflare Proxy nếu bạn cấu hình SSL/TLS ở chế độ **Full (strict)** sau khi GitHub đã cấp xong chứng chỉ).*

---

## 6. Bản quyền Demo

Sản phẩm thiết kế và phát triển mẫu bởi **[NK làm web](https://nklamweb.com)** — Thiết kế website chuyên nghiệp, chuẩn SEO và tối ưu hiệu năng.
