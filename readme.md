# tunn.sat — Bluebook-style Digital SAT practice

Site tĩnh (HTML/CSS/JS thuần, không cần build). Chạy được trên Netlify, Cloudflare Pages hoặc GitHub Pages.

## Chạy thử trên máy
```bash
cd tunnsat
python3 -m http.server 8000      # mở http://localhost:8000
```
Trên localhost có nút **"Use a local test account"** để đăng nhập thử khi chưa cấu hình Firebase (nút này không bao giờ hiện trên web thật).

## Trước khi đưa lên mạng (làm 1 lần)
1. **Firebase** (đăng nhập Google + email/mật khẩu, lưu kết quả học sinh):
   - Tạo project ở console.firebase.google.com → Authentication → bật *Google* và *Email/Password*.
   - Authentication → Settings → Authorized domains: thêm `tunnsat.site` (và domain netlify nếu dùng).
   - Firestore Database → Create database → dán `firestore.rules` (thay `ADMIN_EMAIL`) → Publish.
   - Project settings → Web app → copy config vào `APP_CONFIG.firebase` trong `assets/js/config.js`.
   - Điền email admin vào `adminEmails`.
2. **Desmos**: xin key ở desmos.com/api, điền `desmosApiKey` (đang dùng key demo).
3. **Premium**:
   - `node tools/premium/keygen.mjs` → tạo `assets/premium-key.json` (công khai) và private key **ngoài** thư mục web (`../tunnsat-private/`). **Cất private key thật kỹ.**
   - Tạo Google Sheet → Extensions → Apps Script → dán `backend/Code.gs` → Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone) → copy URL `/exec` vào `APP_CONFIG.premium.api`.
   - Mở lại Sheet → menu **tunn.sat Premium → Set up sheets**, rồi **Đặt private key…** (dán nội dung file private key).
   - Menu **Cài đặt thanh toán (webhook)…** → lấy `?hook=…` ghép sau `/exec` → dán làm URL webhook trên SePay.
   - Điền số tài khoản MB Bank + tên chủ tài khoản vào `APP_CONFIG.premium.bank`.
   - Mỗi lần sửa `Code.gs`: Deploy → Manage deployments → Edit → **New version** (giữ nguyên URL).

## Nhiều thiết bị: Premium + tiến độ theo tài khoản (v3.1)
- **Premium theo tài khoản**: học sinh đăng nhập cùng tài khoản trên máy khác → Premium tự bật, không cần nhập lại code (trang đọc code trong hồ sơ Firestore của chính học sinh rồi gọi `activate`; server hiện CHƯA kiểm tra token Firebase). Thanh toán ở máy này, máy kia đang mở cũng tự lên Premium khi quay lại tab.
- **Mỗi code tối đa 2 thiết bị** — mặc định trong `backend/code.gs` (đổi được bằng Script Property `MAX_DEVICES`). Máy thứ 3 bị từ chối cả khi đăng nhập lẫn khi nhập code, và thấy cửa sổ "Premium is on 2 devices" để gỡ 1 máy cũ (tối đa 3 lần gỡ / 30 ngày; hơn nữa thì dùng menu **Reset thiết bị của code**). Máy bị gỡ bị khóa lại trong vòng ~1 giờ (`recheckHours`), và không tự chiếm lại chỗ trống.
- Cột `DEVICES` trong sheet Codes giờ ghi `id~tên~lần dùng cuối` (ví dụ `k_ab12…~Chrome on Windows~1762…`); dữ liệu cũ (chỉ có id) vẫn đọc được. Thêm cột `REMOVALS` (tự tạo).
- **Tiến độ theo tài khoản** (`assets/js/sync.js`): bài đang làm dở và kết quả đã nộp được đẩy lên Firestore `users/{uid}/attempts/s_<id>` và tự kéo về các máy khác (làm dở ở máy A, mở máy B làm tiếp đúng câu đó; kết quả/streak hiện ở mọi máy). Không cần sửa Firestore rules. Máy nào lấy lại bài sau cùng thì thắng; tab thi cũ ở máy kia tự dừng để không ghi đè.
- Đăng xuất: gửi nốt dữ liệu lên rồi xóa bản trên trình duyệt (máy dùng chung không giữ lịch sử); nếu chưa gửi được thì cất riêng và trả lại khi tài khoản đó đăng nhập lại.
- **Cập nhật server**: dán `backend/code.gs` mới vào Apps Script → Deploy → Manage deployments → Edit → **New version** (giữ nguyên URL). Làm bước này **trước** khi deploy web.
- **Admin → Students** xem được mọi học sinh: tổng quan (đã làm, đang làm dở, điểm TB, thời gian luyện, streak, lần hoạt động cuối; có tìm kiếm) và nút **Progress** cho từng em (bài đang làm dở: đang ở module/câu nào, đã trả lời bao nhiêu; mọi bài đã nộp kèm điểm từng domain/skill; kỹ năng yếu nhất). Dữ liệu lấy từ `users/{uid}` (sync.js cập nhật) và `users/{uid}/attempts`; chỉ học sinh đã đăng nhập bản web này mới có hồ sơ. Cần `firestore.rules` đã publish (email admin cho phép đọc mọi `users`).
- **Server 3.2.1** (ghép từ bản đang chạy 3.1.2): xem trạng thái đơn phải đúng tài khoản tạo đơn; giới hạn số request theo thiết bị/tài khoản (`LIMITS`; Apps Script không thấy IP và không trả được HTTP 429); đổi trình duyệt trên cùng máy thì thay chỗ cũ thay vì tốn thêm chỗ (tối đa 5 lần / 30 ngày, cột `REBINDS`).
- **CSP** nằm trong thẻ `<meta>` ở `index.html` (GitHub Pages bỏ qua `_headers`). Thêm dịch vụ ngoài mới thì phải thêm tên miền vào đó.
- Test: `node scripts/test-sync.mjs`, `node scripts/test-devices.mjs`.

## Thêm đề
- Đề miễn phí: file `tests/<id>.js` (xem cú pháp trong trang **Help**), thêm vào `tests/manifest.js` `{ file: '<id>.js', v: '1', added: 'YYYY-MM-DD' }`.
- Đề Premium: thêm `premium: yes` vào front matter rồi chạy `node tools/premium/encrypt.mjs` (tự mã hóa vào `tests/premium/` và sửa manifest).
- **Prediction Tests**: front matter `section: prediction`, `premium: yes`, `date: YYYY-MM` (tháng thi), một file chứa đủ 4 module (`## RW Module 1 | 32`, `## RW Module 2 | 32`, `## Math Module 1 | 35`, `## Math Module 2 | 35`), mỗi câu có `Skill:`. Chạy `node tools/premium/encrypt.mjs`, rồi `node tools/index-add.mjs` (thêm đề vào `tests/index.js` để web vẫn tải nhanh; thiếu bước này web chạy chế độ dự phòng, tải mọi file đề). Hình đặt ở `tests/images/<id>/`.
- Hoặc dùng trang **#/admin → New test**: soạn có preview, bấm **Export .zip**, giải nén vào thư mục web.
- Đề cũ (định dạng `SATLibrary.register({ id, source: String.raw\`...\` })`) chép thẳng vào `tests/`. Đề Premium cũ đã mã hóa bằng key cũ thì cần giải mã bằng key cũ rồi mã hóa lại bằng key mới.
- **Xóa các đề mẫu** (`sample-*.js`, `words-in-context-1.js`, `algebra-a.js`, `tests/premium/*`) khi đã có đề thật.

## Kiểm tra trước mỗi lần deploy
```bash
node tools/premium/encrypt.mjs --check                 # không còn đề Premium dạng chữ thường, không có private key
node scripts/test.mjs --key ../tunnsat-private/premium-private-key.json
```
Sửa JS/CSS thì tăng phiên bản `3.0.0` trong `index.html` (mọi `?v=`) và `config.js`. Sửa đề thì tăng `v` của đề trong manifest.

## Deploy lên Netlify
app.netlify.com/drop → kéo cả thư mục `tunnsat` vào → Domain management → thêm `tunnsat.site` → sửa DNS ở nơi mua domain theo hướng dẫn của Netlify. Lần sau: tab **Deploys** → kéo thả lại thư mục. Sau deploy nhấn Ctrl/Cmd+Shift+R.

## Test Premium không cần Google
```bash
node tools/premium/sim.mjs --key ../tunnsat-private/premium-private-key.json   # chạy Code.gs thật trong Node
```
Đặt tạm `premium.api = 'http://localhost:8787/exec'` (chỉ để test trên máy).

## Cấu trúc
`assets/js/` — `parser.js` (đọc đề), `latex.js` (KaTeX + bảng/hình), `grading.js` + `irt.js` (chấm điểm), `store.js` (tải đề song song, lưu bài), `premium.js` (mã hóa/thiết bị/thanh toán), `auth.js` (Firebase), `views/*` (các trang), `app.js` (router).
