import { useState } from "react";
import Container from "./components/Container/Container";
import LoginPage from "./components/LoginPage/LoginPage";
import "./style/style.scss";

function App() {
  const [isLogin, setIsLogin] = useState(document.cookie.includes("token="));
  const [user, setUser] = useState(null);

  function login(userData) {
    setUser(userData);
    setIsLogin(true);
  }

  function logout() {
    document.cookie = "token=; max-age=0; path=/";
    setUser(null);
    setIsLogin(false);
  }

  if (!isLogin) {
    return <LoginPage onLogin={login} />;
  }

  return <Container onLogout={logout} user={user} />;
}

export default App;