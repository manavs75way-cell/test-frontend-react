import { useForm } from "react-hook-form";
import type { CSSProperties } from "react";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/store/authSlice";

import { useNavigate } from "react-router-dom";

interface LoginFormState {
  email: string;
  password: string;
}

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormState>();

  const onSubmit = (data: LoginFormState) => {
    // Determine role based on email
    const role = data.email.toLowerCase().includes("admin") ? "admin" : "user";

    // Dispatch login action
    dispatch(
      setCredentials({
        user: { email: data.email, role },
        token: "mock-token-123",
      })
    );

    // Redirect based on role
    if (role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/page");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>
      <h2>Login</h2>

      <div style={styles.inputGroup}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
          style={styles.input}
        />
        {errors.email && <p style={styles.error}>{errors.email.message}</p>}
      </div>

      <div style={styles.inputGroup}>
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: "Password is required" })}
          style={styles.input}
        />
        {errors.password && <p style={styles.error}>{errors.password.message}</p>}
      </div>

      <button type="submit" style={styles.button}>
        Login
      </button>
    </form>
  );
};

const styles: Record<string, CSSProperties> = {
  form: {
    width: "300px",
    margin: "100px auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "8px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
    margin: "4px 0 0",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
  },
};
