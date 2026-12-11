import { useState } from "react";
import "./App.css";

// Danh sách thông báo lỗi chuẩn cho từng ô nhập liệu
const MESSAGE_ERROR = {
  username: "Username error",
  email: "Email error",
  password: "Password error",
  confirmPassword: "Password must be the same"
};

// Biểu thức chính quy (Regex) dùng để kiểm tra định dạng dữ liệu
const REGEX = {
  username: /^[a-zA-Z]{2,}$/, // Chỉ chứa chữ cái, tối thiểu 2 ký tự
  email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/, // Định dạng email chuẩn
  password: /^[a-zA-Z0-9!@#$%^&*) (+=._-]{6,}$/
};

export default function App() {
  // Khởi tạo state dạng object lưu trữ value và error của từng ô nhập
  const [form, setForm] = useState({});

  // Hàm xử lý kiểm tra validate ngay khi người dùng nhập liệu
  function handleChange(event) {
    let error;
    const { name, value } = event.target;

    // Logic xác thực dữ liệu từng trường
    if (name === "password") {
      if (form.confirmPassword && form.confirmPassword.value) {
        error = value === form.confirmPassword.value ? "" : MESSAGE_ERROR[name];
      } else {
        error = REGEX[name].test(value) ? "" : MESSAGE_ERROR[name];
      }
    } else if (name === "confirmPassword") {
      error = value === (form.password ? form.password.value : "") ? "" : MESSAGE_ERROR[name];
    } else {
      error = REGEX[name].test(value) ? "" : MESSAGE_ERROR[name];
    }

    // Cập nhật giá trị và lỗi mới vào State
    setForm({
      ...form,
      [name]: { value, error }
    });
  }

  // Hàm xử lý sự kiện khi nhấn nút Submit
  function handleSubmit() {
    // Kiểm tra xem tất cả các ô nhập liệu đã được điền thông tin chưa
    const isFilled =
      form.username && form.username.value &&
      form.email && form.email.value &&
      form.password && form.password.value &&
      form.confirmPassword && form.confirmPassword.value;

    // Kiểm tra xem có ô nào đang chứa lỗi hay không
    const isError =
      isFilled &&
      (form.username.error || form.email.error || form.password.error || form.confirmPassword.error);

    // Hiển thị thông báo phản hồi tương ứng
    alert(isFilled && !isError
      ? "Sign up successfully!!!"
      : "Please fill out all the fields!!!");
  }

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h1>Sign up</h1>
      <form>
        {/* Trường Username */}
        <div className={`custom-input ${form.username && form.username.error ? "custom-input-error" : ""}`}>
          <label>Username</label>
          <input
            name="username"
            value={(form.username && form.username.value) || ""}
            onChange={handleChange}
          />
          {form.username && form.username.error && <p className="error">{form.username.error}</p>}
        </div>

        {/* Trường Email */}
        <div className={`custom-input ${form.email && form.email.error ? "custom-input-error" : ""}`}>
          <label>Email</label>
          <input
            name="email"
            value={(form.email && form.email.value) || ""}
            onChange={handleChange}
          />
          {form.email && form.email.error && <p className="error">{form.email.error}</p>}
        </div>

        {/* Trường Password */}
        <div className={`custom-input ${form.password && form.password.error ? "custom-input-error" : ""}`}>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={(form.password && form.password.value) || ""}
            onChange={handleChange}
          />
          {form.password && form.password.error && <p className="error">{form.password.error}</p>}
        </div>

        {/* Trường Confirm Password */}
        <div className={`custom-input ${form.confirmPassword && form.confirmPassword.error ? "custom-input-error" : ""}`}>
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={(form.confirmPassword && form.confirmPassword.value) || ""}
            onChange={handleChange}
          />
          {form.confirmPassword && form.confirmPassword.error && <p className="error">{form.confirmPassword.error}</p>}
        </div>

        {/* Nút gửi form */}
        <button type="button" onClick={handleSubmit}>Submit</button>
      </form>
    </div>
  );
}