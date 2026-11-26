import { useState } from "react";
import Container from "./components/Container/Container";
import LoginPage from "./components/LoginPage/LoginPage";
import './style/style.scss'

function App() {
  const [isLogin, setIsLogin] = useState(localStorage.getItem("token") ? true : false);

  function login() {
    setIsLogin(true);
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLogin(false);
  }

  if (!isLogin) {
    return <LoginPage onLogin={login} />;
  }

  return <Container onLogout={logout} />;
}

export default App;
