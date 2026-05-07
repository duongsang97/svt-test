/**
 * SVT Portal — Login Logic
 * File: app.js
 *
 * SINH VIÊN CHÚ Ý: File này chứa các lỗi logic.
 * Nhiệm vụ của bạn là tìm và sửa tất cả các lỗi.
 * Xem file README.md để biết chi tiết bài tập.
 */

// ============================================================
// DỮ LIỆU TÀI KHOẢN HỢP LỆ
// ============================================================
const VALID_ACCOUNTS = [
  { username: "admin",    password: "Admin@123",   role: "Quản trị viên" },
  { username: "sinhvien", password: "Sv@2026",     role: "Sinh viên"     },
  { username: "giaovien", password: "Gv@2026",     role: "Giáo viên"     },
];

const MAX_ATTEMPTS = 3;   // Số lần thử tối đa
const MIN_PASSWORD_LENGTH = 6; // Độ dài mật khẩu tối thiểu

// ============================================================
// TRẠNG THÁI
// ============================================================
let loginAttempts = 0;
let isLocked = false;

// ============================================================
// KHỞI TẠO KHI TRANG TẢI XONG
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  restoreRememberMe();
  updateAttemptInfo();

  document.getElementById("loginForm").addEventListener("submit", handleLogin);
  document.getElementById("togglePassword").addEventListener("click", togglePasswordVisibility);
});

// ============================================================
// XỬ LÝ ĐĂNG NHẬP
// ============================================================
function handleLogin(event) {
  event.preventDefault();

  if (isLocked) {
    showAlert("Tài khoản đã bị khóa do nhập sai quá nhiều lần. Vui lòng thử lại sau.", "error");
    return;
  }

  clearErrors();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // --- KIỂM TRA FORM ---
  if (!validateForm(username, password)) {
    return;
  }

  // --- KIỂM TRA ĐỘ DÀI MẬT KHẨU ---
  // 🐛 LỖI 1: Điều kiện kiểm tra độ dài sai — sinh viên cần tìm và sửa
  if (password.length > MIN_PASSWORD_LENGTH) {
    showFieldError("passwordError", `Mật khẩu phải có ít nhất ${MIN_PASSWORD_LENGTH} ký tự.`);
    markInputError("password");
    return;
  }

  // --- TÌM TÀI KHOẢN KHỚP ---
  const account = findAccount(username, password);

  if (account) {
    // Đăng nhập thành công
    // 🐛 LỖI 2: Số lần thử vẫn bị tăng ngay cả khi đăng nhập THÀNH CÔNG
    loginAttempts++;
    handleLoginSuccess(account);
  } else {
    // Đăng nhập thất bại
    handleLoginFailure();
  }
}

// ============================================================
// KIỂM TRA FORM (VALIDATION)
// ============================================================
function validateForm(username, password) {
  let isValid = true;

  // 🐛 LỖI 3: Dùng && thay vì || — chỉ báo lỗi khi CẢ HAI trường đều trống,
  //           thay vì báo lỗi khi MỘT TRONG HAI trường trống
  if (!username && !password) {
    if (!username) {
      showFieldError("usernameError", "Vui lòng nhập tên đăng nhập.");
      markInputError("username");
      isValid = false;
    }
    if (!password) {
      showFieldError("passwordError", "Vui lòng nhập mật khẩu.");
      markInputError("password");
      isValid = false;
    }
  }

  return isValid;
}

// ============================================================
// TÌM TÀI KHOẢN
// ============================================================
function findAccount(username, password) {
  // 🐛 LỖI 4: So sánh username phân biệt chữ HOA/thường dù yêu cầu không phân biệt.
  //           "Admin" và "admin" phải được coi là giống nhau.
  return VALID_ACCOUNTS.find(
    (acc) => acc.username === username && acc.password === password
  );
}

// ============================================================
// XỬ LÝ KHI ĐĂNG NHẬP THÀNH CÔNG
// ============================================================
function handleLoginSuccess(account) {
  const rememberMe = document.getElementById("rememberMe").checked;

  // 🐛 LỖI 5: Điều kiện "ghi nhớ đăng nhập" bị đảo ngược (! thừa).
  //           Khi checkbox được CHỌN thì mới lưu, không phải khi KHÔNG chọn.
  if (!rememberMe) {
    localStorage.setItem("rememberedUser", document.getElementById("username").value);
  }

  showAlert(`✅ Đăng nhập thành công! Xin chào, ${account.role}.`, "success");

  sessionStorage.setItem("loggedInUser", account.username);
  sessionStorage.setItem("loggedInRole", account.role);

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1500);
}

// ============================================================
// XỬ LÝ KHI ĐĂNG NHẬP THẤT BẠI
// ============================================================
function handleLoginFailure() {
  loginAttempts++;

  const remaining = MAX_ATTEMPTS - loginAttempts;

  if (remaining <= 0) {
    isLocked = true;
    document.getElementById("loginBtn").disabled = true;
    showAlert("🔒 Tài khoản bị khóa sau 3 lần nhập sai. Vui lòng liên hệ quản trị viên.", "error");
  } else {
    showAlert(`❌ Tên đăng nhập hoặc mật khẩu không đúng. Còn ${remaining} lần thử.`, "error");
  }

  updateAttemptInfo();
}

// ============================================================
// HIỆN/ẨN MẬT KHẨU
// ============================================================
function togglePasswordVisibility() {
  const input = document.getElementById("password");
  const btn = document.getElementById("togglePassword");

  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "🙈";
  } else {
    input.type = "password";
    btn.textContent = "👁";
  }
}

// ============================================================
// KHÔI PHỤC "GHI NHỚ ĐĂNG NHẬP"
// ============================================================
function restoreRememberMe() {
  const saved = localStorage.getItem("rememberedUser");
  if (saved) {
    document.getElementById("username").value = saved;
    document.getElementById("rememberMe").checked = true;
  }
}

// ============================================================
// CẬP NHẬT THÔNG TIN SỐ LẦN THỬ
// ============================================================
function updateAttemptInfo() {
  const info = document.getElementById("attemptInfo");
  if (loginAttempts > 0) {
    info.textContent = `Đã thử: ${loginAttempts} / ${MAX_ATTEMPTS} lần`;
  } else {
    info.textContent = "";
  }
}

// ============================================================
// TIỆN ÍCH HIỂN THỊ
// ============================================================
function showAlert(message, type) {
  const box = document.getElementById("alertBox");
  box.className = `alert alert-${type}`;
  box.textContent = message;
}

function showFieldError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

function markInputError(inputId) {
  document.getElementById(inputId).classList.add("input-error");
}

function clearErrors() {
  document.getElementById("usernameError").textContent = "";
  document.getElementById("passwordError").textContent = "";
  document.getElementById("alertBox").className = "alert";
  document.getElementById("alertBox").textContent = "";
  document.getElementById("username").classList.remove("input-error");
  document.getElementById("password").classList.remove("input-error");
}
