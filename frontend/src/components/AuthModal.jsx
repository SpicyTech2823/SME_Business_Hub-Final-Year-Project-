import { useEffect, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const emptyForm = {
  full_name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  role: "customer",
};

export default function AuthModal({
  isOpen,
  onClose,
  onLogin,
  initialMode = "login",
}) {
  const [isLogin, setIsLogin] = useState(initialMode === "login");
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsLogin(initialMode === "login");
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const switchMode = (loginMode) => {
    setIsLogin(loginMode);
    setError("");
    setNotice("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    if (!isLogin && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        const result = await loginUser({
          email: form.email,
          password: form.password,
        });
        onLogin(result.user);
        onClose();
      } else {
        await registerUser({
          full_name: form.full_name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          role: form.role,
        });
        setForm((current) => ({ ...emptyForm, email: current.email }));
        setIsLogin(true);
        setNotice("Account created. You can now log in.");
      }
    } catch (requestError) {
      setError(
        requestError.message || "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 text-2xl font-bold leading-none text-gray-400 hover:text-gray-600"
        >
          &times;
        </button>
        <h2
          id="auth-modal-title"
          className="mb-6 text-center text-2xl font-bold text-gray-900"
        >
          {isLogin ? "Welcome Back!" : "Create an Account"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <label className="block text-sm font-medium text-gray-700">
                Full Name
                <input
                  name="full_name"
                  required
                  autoComplete="name"
                  value={form.full_name}
                  onChange={update}
                  className={`${inputClass} mt-1`}
                  placeholder="Your name"
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Phone
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update}
                  className={`${inputClass} mt-1`}
                  placeholder="Your phone number"
                />
              </label>
            </>
          )}
          <label className="block text-sm font-medium text-gray-700">
            Email Address
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={update}
              className={`${inputClass} mt-1`}
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Password
            <input
              name="password"
              type="password"
              required
              minLength={isLogin ? undefined : 8}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={form.password}
              onChange={update}
              className={`${inputClass} mt-1`}
            />
          </label>
          {!isLogin && (
            <>
              <label className="block text-sm font-medium text-gray-700">
                Confirm Password
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={update}
                  className={`${inputClass} mt-1`}
                />
              </label>
              <label className="block text-sm font-medium text-gray-700">
                Account Type
                <select
                  name="role"
                  value={form.role}
                  onChange={update}
                  className={`${inputClass} mt-1`}
                >
                  <option value="customer">Customer</option>
                  <option value="business_owner">Business Owner</option>
                </select>
              </label>
            </>
          )}
          {notice && (
            <p role="status" className="text-sm font-medium text-emerald-700">
              {notice}
            </p>
          )}
          {error && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-lg py-2.5 font-semibold text-white transition disabled:cursor-wait disabled:opacity-60 ${isLogin ? "bg-[#3E9363] hover:bg-emerald-700" : "bg-sky-600 hover:bg-sky-700"}`}
          >
            {loading ? "Please wait…" : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => switchMode(!isLogin)}
            className="font-semibold text-sky-600 hover:underline"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
