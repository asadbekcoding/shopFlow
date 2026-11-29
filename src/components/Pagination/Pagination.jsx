import style from "./Pagination.module.scss";

const Pagination = ({ page, setPage, total, limit }) => {
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= page - 1 && i <= page + 1)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  const goPage = (num) => {
    setPage(num);
    window.scrollTo(0, 0);
  };

  return (
    <div className={style["wrapper"]}>
      <div className={style["buttons"]}>
        <button
          className={style["btn"]}
          disabled={page === 1}
          onClick={() => goPage(page - 1)}
        >
          &lt;
        </button>

        {pages.map((item, i) =>
          item === "..." ? (
            <span key={i} className={style["dots"]}>
              ...
            </span>
          ) : (
            <button
              key={i}
              className={`${style["btn"]} ${page === item ? style["active"] : ""}`}
              onClick={() => goPage(item)}
            >
              {item}
            </button>
          )
        )}

        <button
          className={style["btn"]}
          disabled={page === totalPages}
          onClick={() => goPage(page + 1)}
        >
          &gt;
        </button>
      </div>

      <p className={style["info"]}>
        {page} / {totalPages}
      </p>
    </div>
  );
};

export default Pagination;