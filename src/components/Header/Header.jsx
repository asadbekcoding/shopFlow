import style from './Header.module.scss'
import logo from "../src/assets/images/desktop/logo.svg"
import month from "../src/assets/images/desktop/month.svg"
import sun from "../src/assets/images/desktop/sun.svg"
import avatar from "../src/assets/images/desktop/userAvatar.svg"
import logoutday from "../src/assets/images/desktop/logout.svg"
import logoutnight from "../src/assets/images/desktop/logout_night.svg"
import searchimg from "../src/assets/images/desktop/search.svg"

const Header = ({search, setSearch, onLogout, hiDark }) => {
  return (
    <header>
    <div className={style['header']}>
      <div className={style['header_mobile']}>
      <div className={style['logo']}>
       <a href="#">
        <img src={logo} alt="no-foto" />
        </a> 
        <div className={style['logo_text']}>
            <h1>ShopFlow</h1>
            <p>Product Catalog</p>
        </div>
      </div>
      <div className={style['account_mobile']}>
        <div onClick={hiDark} className={style['dark_mode']}>
            <div  className={style['day']}>
                <img src={month} alt="no-foto" />
            </div>
            <div className={style['night']}>
                <img src={sun} alt="no-foto" />
            </div>
        </div>
        <div className={style['account_name']}>
            <img src={avatar} alt="no-foto" />
            <h3>Emily J.</h3>
        </div>
        <div onClick={onLogout} className={style['logout']}>
            <div className={style['logout_day']}><img src={logoutday} alt="no-foto" /></div>
            <div className={style['logout_night']}><img src={logoutnight} alt="no-foto" /></div>
            <p>Logout</p>
        </div>
      </div>
      </div>
      <div className={style['search']}>
        <img src={searchimg} alt="foto" />
        <input 
        type="text" 
        placeholder='Search products...'
        value={search}
        onChange={(e) => setSearch(e.target.value)} 
        />
      </div>
      <div className={style['account']}>
        <div onClick={hiDark} className={style['dark_mode']}>
             <div  className={style['day']}>
                <img src={month} alt="no-foto" />
            </div>
            <div className={style['night']}>
                <img src={sun} alt="no-foto" />
            </div>
        </div>
        <div className={style['account_name']}>
            <img src="../src/assets/images/desktop/userAvatar.svg" alt="no-foto" />
            <h3>Emily J.</h3>
        </div>
        <div onClick={onLogout} className={style['logout']}>
            <div className={style['logout_day']}><img src={logoutday} alt="no-foto" /></div>
            <div className={style['logout_night']}><img src={logoutnight} alt="no-foto" /></div>
            <p>Logout</p>
        </div>
      </div>
    </div>
    </header>
  )
}

export default Header
