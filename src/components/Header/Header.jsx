import { useState, useEffect } from "react";
import style from "./Header.module.scss";

const Header = ({ search, setSearch, onLogout, hiDark, user }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <header>
      <div className={style["header"]}>
        <div className={style["header_mobile"]}>
          <div className={style["logo"]}>
            <a href="#">
              <img src="/images/logo.svg" alt="no-foto" />
            </a>
            <div className={style["logo_text"]}>
              <h1>ShopFlow</h1>
              <p>Product Catalog</p>
            </div>
          </div>

          <div className={style["account_mobile"]}>
            <div onClick={hiDark} className={style["dark_mode"]}>
              <div className={style["day"]}>
                <img src="/images/month.svg" alt="no-foto" />
              </div>
              <div className={style["night"]}>
                <img src="/images/sun.svg" alt="no-foto" />
              </div>
            </div>
            <div className={style["gamburger"]} onClick={() => setOpen(true)}>
              <img
                className={style["gamburger_day"]}
                src="/images/gamburger_day.svg"
                alt="no-foto"
              />
              <img
                className={style["gamburger_night"]}
                src="/images/gamburger_night.svg"
                alt="no-foto"
              />
            </div>
          </div>
        </div>

        <div className={style["search"]}>
          <img src="/images/search.svg" alt="foto" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className={style["account"]}>
          <div onClick={hiDark} className={style["dark_mode"]}>
            <div className={style["day"]}>
              <img src="/images/month.svg" alt="no-foto" />
            </div>
            <div className={style["night"]}>
              <img src="/images/sun.svg" alt="no-foto" />
            </div>
          </div>
          <div className={style["account_name"]}>
            <img src="/images/userAvatar.svg" alt="no-foto" />
            <h3>{user ? user.firstName : "User"}</h3>
          </div>
          <div onClick={onLogout} className={style["logout"]}>
            <div className={style["logout_day"]}>
              <img src="/images/logout.svg" alt="no-foto" />
            </div>
            <div className={style["logout_night"]}>
              <img src="/images/logout_night.svg" alt="no-foto" />
            </div>
            <p>Logout</p>
          </div>
        </div>
      </div>

      {open && (
        <div className={style["sidebar"]} onClick={() => setOpen(false)}>
          <div className={style["sidebar_drawer"]} onClick={(e) => e.stopPropagation()}
          >
            <div className={style['top']}>

              <div className={style["logo_text"]}>
                <a href="#">
                  <img src="/images/logo.svg" alt="no-foto" />
                  <h1>ShopFlow</h1>
                </a>
                <div className={style["close"]}>
                  <button
                    className={style["close_btn"]}
                    onClick={() => setOpen(false)}
                  >
                    ✕
                  </button>
                </div>
              </div>
              <div className={style["line"]}></div>
              <div className={style["account_name"]}>
                <img src="/images/userAvatar.svg" alt="no-foto" />
                <h3>{user ? user.firstName : "User"}</h3>
              </div>
              <div onClick={hiDark} className={style["dark_mode"]}>
                <div className={style["day"]}>
                  <img src="/images/month.svg" alt="no-foto" />
                  <p>Dark Mode</p>
                </div>
                <div className={style["night"]}>
                  <img src="/images/sun.svg" alt="no-foto" />
                  <p>Light Mode</p>
                </div>
              </div>
            </div>

            <div onClick={onLogout} className={style["logout"]}>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                ></path>
              </svg>
              <p>Logout</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
