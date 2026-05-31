import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";

import { Eye, EyeOff } from "lucide-react";

import { auth } from "../firebase/config.js";

export default function AuthPage() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const handleAuth = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Email dan password wajib diisi");
      return;
    }

    if (!isLogin && !name) {
      alert("Nama wajib diisi");
      return;
    }

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);

        alert("Login berhasil");

        navigate("/dashboard-user");
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await updateProfile(userCredential.user, {
          displayName: name,
        });

        alert("Registrasi berhasil");

        setIsLogin(true);
      }
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        alert("Email sudah digunakan");
      } else if (error.code === "auth/invalid-email") {
        alert("Format email tidak valid");
      } else if (error.code === "auth/weak-password") {
        alert("Password minimal 6 karakter");
      } else if (error.code === "auth/invalid-credential") {
        alert("Email atau password salah");
      } else if (error.code === "auth/user-not-found") {
        alert("Akun tidak ditemukan");
      } else if (error.code === "auth/wrong-password") {
        alert("Password salah");
      } else {
        alert(error.message);
      }
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      alert("Masukkan email terlebih dahulu");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);

      alert("Link reset password sudah dikirim ke email");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      className="min-h-screen overflow-hidden flex items-center justify-center px-6 relative"
      style={{ background: 'linear-gradient(160deg, #eef7ff 0%, #dceeff 25%, #cfe7ff 55%, #edf7ff 100%)' }}
    >
      {/* background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(147,197,253,0.28) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(186,230,255,0.28) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute top-[40%] left-[35%] w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(186,230,255,0.18) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* CARD */}
      <div
        className="relative z-10 w-full max-w-md rounded-[2rem] p-8 md:p-10"
        style={{
          background: "rgba(255,255,255,0.68)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(147,197,253,0.45)",
          boxShadow: "0 20px 60px rgba(59,130,246,0.12)",
        }}
      >
        {/* logo */}
        <div className="flex justify-center mb-7">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center relative"
            style={{
              background: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(147,197,253,0.5)",
              boxShadow: "0 0 25px rgba(59,130,246,0.18)",
            }}
          >
            <div className="w-9 h-9 bg-gradient-to-tr from-blue-400 via-sky-400 to-cyan-300 rotate-45 rounded-lg"></div>
          </div>
        </div>

        {/* heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-slate-800 mb-2 tracking-tight">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <p className="text-center text-slate-500 mb-8 text-sm md:text-base">
          Masuk ke akun Skripsivibe AI
        </p>

        {/* form */}
        <form onSubmit={handleAuth} className="space-y-5">
          {!isLogin && (
            <input
              type="text"
              placeholder="Nama Lengkap"
              className="w-full rounded-2xl px-5 py-3.5 outline-none text-slate-700 placeholder:text-slate-400 transition-all"
              style={{
                background: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(147,197,253,0.35)",
              }}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-2xl px-5 py-3.5 outline-none text-slate-700 placeholder:text-slate-400 transition-all"
            style={{
              background: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(147,197,253,0.35)",
            }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full rounded-2xl px-5 py-3.5 pr-14 outline-none text-slate-700 placeholder:text-slate-400 transition-all"
              style={{
                background: "rgba(255,255,255,0.8)",
                border: "1px solid rgba(147,197,253,0.35)",
              }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-500 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* button */}
          <button
            type="submit"
            className="w-full text-white py-3.5 rounded-2xl font-bold text-sm md:text-base hover:scale-[1.01] transition-all"
            style={{
              background: "linear-gradient(135deg, #2563eb, #0ea5e9)",
              boxShadow: "0 10px 25px rgba(59,130,246,0.35)",
            }}
          >
            {isLogin ? "Masuk" : "Daftar"}
          </button>

          {/* forgot password */}
          {isLogin && (
            <button
              type="button"
              onClick={handleForgotPassword}
              className="w-full text-sm text-blue-500 hover:text-blue-600 transition-colors"
            >
              Lupa Password?
            </button>
          )}
        </form>

        {/* switch */}
        <div className="mt-8 text-center text-sm text-slate-500">
          {isLogin ? (
            <>
              Belum punya akun?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="font-semibold text-blue-500 hover:text-blue-600"
              >
                Daftar
              </button>
            </>
          ) : (
            <>
              Sudah punya akun?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="font-semibold text-blue-500 hover:text-blue-600"
              >
                Masuk
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}