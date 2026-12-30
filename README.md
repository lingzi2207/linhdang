# linhdang.id.vn

Web cá nhân của Linh Đặng, biên tập viên và dịch giả sách. Web tĩnh, song ngữ Việt Anh, không cần cài gói nào ngoài Node.

## Sửa nội dung

- `content/sach.json`: danh sách sách. Thêm một cuốn là thêm một dòng, kệ sách ở đầu trang tự có thêm gáy.
  - `nhom`: `bien-tap`, `dich`, `xuat-ban` hoặc `kich-ban`
  - `gay`: màu (`lam troi cham son cam vang luc tim hong trang muc`), `cao` (tối đa 100), `day` (độ dày), `co` (cỡ chữ)
- `content/mau.json`: các bảng màu. Đổi `mau` trong `content/chung.json` là đổi màu cả web. `node build.mjs --xem-thu --so-mau` dựng trang xem thử so sánh các bảng.
- `content/chung.json`: email, điện thoại, Zalo, LinkedIn, Facebook, đơn vị đã hợp tác. Để trống mục nào thì mục đó ẩn đi.
- `content/vi.json`, `content/en.json`: toàn bộ chữ trên web, hai tệp giữ cùng cấu trúc.
- `public/linh.jpg` và `linh.webp`: ảnh chân dung. `public/chia-se-*.jpg`: ảnh hiện khi chia sẻ đường dẫn.

## Chạy và đưa lên mạng

- `npm run dev` mở web tại http://localhost:3000
- `npm run build` ghi web hoàn chỉnh vào `dist/`

Cloudflare: lệnh dựng `npm run build`, thư mục xuất `dist` (giống web cũ).

Phông chữ Alegreya và Alegreya Sans dùng theo giấy phép OFL, kèm trong `public/fonts/`.
