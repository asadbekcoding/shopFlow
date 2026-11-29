import style from "./Modal.module.scss";

const Modal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className={style["overlay"]} onClick={onClose}>
      <div className={style["modal"]} onClick={(e) => e.stopPropagation()}>
        <div className={style["close"]}>
          <button className={style["close_btn"]} onClick={onClose}>
            ✕
          </button>
        </div>
        <div className={style["modal_img"]}>
          <img src={product.thumbnail} alt={product.title} className={style["img"]} />
        </div>
        <div className={style["content"]}>
          <div className={style["info"]}>
            <span className={style["category"]}>{product.category}</span>
            <h2>{product.title}</h2>
            <p className={style["desc"]}>{product.description}</p>
            <div className={style["bottom"]}>
              <p className={style["price"]}>${product.price}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;