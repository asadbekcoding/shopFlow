import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../Header/Header";
import Card from "../Card/Card";
import Pagination from "../Pagination/Pagination";
import Footer from "../Footer/Footer";
import Modal from "../Modal/Modal";
import style from "./Container.module.scss";

const Container = ({ onLogout, user }) => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [darkmode, setDarkmode] = useState(false);

  const limit = 12;

  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    setLoading(true);
    const skip = (page - 1) * limit;

    const url = search
      ? `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

    axios
      .get(url)
      .then((res) => {
        setProducts(res.data.products);
        setTotal(res.data.total);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [page, search]);

  let hiDark = () => {
    setDarkmode(!darkmode);
  };

  useEffect(() => {
    if (darkmode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkmode]);

  return (
    <div className={style["container"]}>
    <Header
      hiDark={hiDark}
      search={search}
      setSearch={setSearch}
      onLogout={onLogout}
      user={user}
    />

      {loading ? (
        <p className={style["loading"]}>Loading...</p>
      ) : (
        <div className={style["container_item"]}>
          {products.map((item) => (
            <Card
              onClick={() => setSelectedProduct(item)}
              key={item.id}
              product={item}
            />
          ))}
        </div>
      )}

      <Modal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Pagination
        page={page}
        setPage={setPage}
        total={total}
        limit={limit}
      />

      <Footer />
    </div>
  );
}

export default Container;