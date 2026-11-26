import style from "./Footer.module.scss";

function Footer() {
  return (
    <footer>
      <div className={style['footer']}>
      <div className={style["footer_logo"]}>
        <div className={style["logo_text"]}>
          <a href="#"> 
          <img src="../src/assets/images/desktop/logo.svg" alt="no-foto" /> 
          <h1>ShopFlow</h1>
          </a>
        </div>
        <p>
          Modern minimalist e-commerce catalog UI designed for Desktop, Tablet,
          and Mobile pagination & auth workflows.
        </p>
      </div>
      <div className={style['footer_links']}>
        <h2>Quick Links</h2>
        <div className={style['links_item']}>
          <span>Catalog</span>
          <span>Categories</span>
        </div>
        <div  className={style['links_item']}>
        <span>Support</span>
        <span>Privacy</span>
      </div>
      </div>
      <div className={style['data_source']}>
        <h3>Data Source</h3>
        <p>Powered by Asadbek</p>
        <span>© {(new Date().getFullYear())} ShopFlow UI Kit. All rights reserved.</span>
      </div>
      </div>
    </footer>
  );
}

export default Footer;
