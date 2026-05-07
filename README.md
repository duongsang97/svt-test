# 🐛 Bài tập Debug — SVT Portal Login

## Giới thiệu

Dự án này mô phỏng trang đăng nhập của hệ thống quản lý sinh viên **SVT Portal**.  
File `app.js` chứa **5 lỗi logic** đã được cố ý đưa vào. Nhiệm vụ của bạn là **tìm và sửa** toàn bộ các lỗi đó.

---

## Cách chạy dự án

Mở file `index.html` trong trình duyệt (khuyến nghị dùng **Live Server** trong VS Code).

---

## Tài khoản thử nghiệm

| Tên đăng nhập | Mật khẩu   | Vai trò       |
|--------------|------------|---------------|
| `admin`      | `Admin@123`| Quản trị viên |
| `sinhvien`   | `Sv@2026`  | Sinh viên     |
| `giaovien`   | `Gv@2026`  | Giáo viên     |

---

## Danh sách 5 lỗi logic cần tìm

| # | Vị trí hàm           | Mô tả triệu chứng                                                                 |
|---|----------------------|-----------------------------------------------------------------------------------|
| 1 | `handleLogin()`      | Nhập mật khẩu ngắn (< 6 ký tự) vẫn đăng nhập được, mật khẩu dài lại bị từ chối  |
| 2 | `handleLogin()`      | Số lần thử tăng lên ngay cả khi đăng nhập **thành công**                         |
| 3 | `validateForm()`     | Bỏ trống **một** trường (username hoặc password) không hiện thông báo lỗi         |
| 4 | `findAccount()`      | Đăng nhập bằng `Admin` (chữ hoa A) thất bại dù tài khoản là `admin`              |
| 5 | `handleLoginSuccess()` | Tick vào "Ghi nhớ đăng nhập" nhưng username **không được lưu**; ngược lại khi **không tick** thì lại lưu |

---

## Gợi ý (chỉ đọc khi cần)

<details>
<summary>Gợi ý Lỗi 1</summary>

Xem xét toán tử so sánh đang được dùng trong điều kiện kiểm tra `password.length`.  
Câu hỏi: Điều kiện nào đúng để báo lỗi "mật khẩu quá ngắn"?

</details>

<details>
<summary>Gợi ý Lỗi 2</summary>

Tìm dòng `loginAttempts++` trong nhánh xử lý **thành công** và xem nó có cần thiết không.

</details>

<details>
<summary>Gợi ý Lỗi 3</summary>

Xem xét toán tử logic `&&` vs `||` trong hàm `validateForm()`.  
Câu hỏi: Khi nào thì ta muốn hiện lỗi — khi cả hai đều trống, hay khi ít nhất một cái trống?

</details>

<details>
<summary>Gợi ý Lỗi 4</summary>

Tìm hiểu phương thức `.toLowerCase()` trong JavaScript.  
Áp dụng nó cho `username` trước khi so sánh với `acc.username`.

</details>

<details>
<summary>Gợi ý Lỗi 5</summary>

Tìm dòng `if (!rememberMe)` — dấu `!` đang làm cho logic bị đảo ngược.

</details>

---

## Yêu cầu nộp bài

1. Sửa tất cả 5 lỗi trong file `app.js`.
2. Với **mỗi lỗi**, viết comment giải thích:
   - Lỗi gốc là gì.
   - Bạn đã sửa như thế nào.
   - Lỗi này thuộc loại lỗi gì (logic / điều kiện / toán tử...).
3. Kiểm tra lại tất cả các trường hợp trong bảng dưới đây:

| Test case                                        | Kết quả mong đợi                              |
|--------------------------------------------------|-----------------------------------------------|
| Để trống cả hai trường, nhấn đăng nhập           | Hiện lỗi cho cả hai trường                    |
| Chỉ để trống username                            | Hiện lỗi cho trường username                  |
| Nhập mật khẩu chỉ 3 ký tự                        | Hiện lỗi "mật khẩu quá ngắn"                  |
| Nhập `Admin` / `Admin@123`                       | Đăng nhập thành công                          |
| Đăng nhập thành công, số lần thử không tăng     | `loginAttempts` giữ nguyên 0                  |
| Tick "Ghi nhớ đăng nhập" rồi đăng nhập          | Username được lưu vào `localStorage`          |
| Nhập sai 3 lần liên tiếp                         | Nút bị vô hiệu hóa, hiện thông báo khóa       |

---

> **Chúc các bạn debug vui vẻ! 🚀**
