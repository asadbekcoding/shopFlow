import { useState } from "react";
import axios from "axios";
import style from "./LoginPage.module.scss";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const res = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password,
      });
      localStorage.setItem("token", res.data.accessToken);
      localStorage.setItem("user", JSON.stringify(res.data));
      onLogin();
    } catch (error) {
      setErr("Login yoki parol xato!");
    }
    setLoading(false);
  };

  return (
    <div className={style["login_wrapper"]}>
      <div className={style["login_card"]}>
        <div className={style["header"]}>
          <div className={style["logo_icon"]}>
            <img src="../src/assets/images/desktop/logo.svg" alt="logo" />
          </div>
          <h2>Kirish</h2>
        </div>

        <form onSubmit={login} className={style["form"]}>
          <div className={style["input_group"]}>
            <label>Login</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
            />
          </div>

          <div className={style["input_group"]}>
            <label>Parol</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parol"
              required
            />
          </div>

          {err && <p className={style["error"]}>{err}</p>}

          <button
            type="submit"
            className={style["submit_btn"]}
            disabled={loading}
          >
            {loading ? "Kuting..." : "Kirish"}
          </button>
        </form>
        <div className={style["demo_info"]}>

          <span>Test akkaunt: <br /> </span> <b>login: emilys</b> <br /> <b>parol: emilyspass</b>

          </div>
      </div>
    </div>
  );
}

export default LoginPage;