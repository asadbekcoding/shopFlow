import style from './Card.module.scss'
const Card = ({ product, onClick }) => {
  return (
    <div onClick={onClick} className={style['card']}>
        <div className={style['card_item']}>
        <img src={product.thumbnail} alt={product.title} />
        </div>
        <div className={style['card_info']}>
        <h4>{product.title}</h4>
        <p>{product.description}</p>
        <div className={style['line']}></div>
        <h3>${product.price}</h3>
        </div>
    </div>
  )
}

export default Card
