import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../Header/Header";
import Card from "../Card/Card";
import Pagination from "../Pagination/Pagination";
import Footer from "../Footer/Footer";
import Modal from "../Modal/Modal";
import style from "./Container.module.scss";

function Container({ onLogout }) {
  const [allProducts, setAllProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [darkmode, setDarkmode] = useState(false);

  const limit = 12;

    useEffect(() => {
      axios
        .get("https://dummyjson.com/products?limit=0")
        .then((res) => {
          setAllProducts(res.data.products);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    }, []);

    useEffect(() => {
      setPage(1);
    }, [search]);

    const filteredProducts = allProducts.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );

    const start = (page - 1) * limit;
    const currentProducts = filteredProducts.slice(start, start + limit);

    let hiDark = () => {
    setDarkmode(!darkmode)
  }


      useEffect(() => {
      if(darkmode){
        document.body.classList.add('dark')
      }else{
        document.body.classList.remove('dark')
      }
    }, [darkmode])

  if (loading) {
    return <p className={style['loading']}>Loading...</p>;
  }

  return (
    <div className={style["container"]}>
      <Header hiDark={hiDark} search={search} setSearch={setSearch} onLogout={onLogout} />
      <div className={style["container_item"]}>
        {currentProducts.map((item) => (
          <Card onClick={() => setSelectedProduct(item)} key={item.id} product={item} />
        ))}
      </div>
      <Modal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <Pagination
        page={page}
        setPage={setPage}
        total={filteredProducts.length}
        limit={limit}
      />
      <Footer />
    </div>
  );
}

export default Container;