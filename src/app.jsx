import { useEffect, useState } from "react";
import { Cart } from "./components/cart";
import { Header } from "./components/header";
import { ProductItem } from "./components/product-item";
// import { products } from "./data";
import { ProductSkeleton } from "./components/product-skeleton";
import { useFetch } from "./hooks/use-fetch";

import "./styles/app.css";

const CART_KEY = "shop365:cart";

export function App() {
  const api = useFetch("https://dummyjson.com");

  const [products, setProducts] = useState([]);
  const [filterSelected, setFilterSelected] = useState("all");
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  // const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);

  const productsFilters =
    filterSelected === "all"
      ? products
      : products.filter((product) => product.category === filterSelected);

  function handleOnChange(event) {
    setFilterSelected(event.target.value);
    // console.log(event.target.value);
  }

  function handleAddCart(idProduct) {
    const productSelected = products.find(
      (product) => product.id === idProduct,
    );

    if (productSelected) {
      const itemExists = cart.find((item) => item.id === idProduct);
      let newCart = [];

      if (itemExists) {
        newCart = cart.map((item) => {
          if (item.id === idProduct) {
            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }
          return item;
        });
      } else {
        const cartItem = {
          ...productSelected,
          quantity: 1,
        };

        newCart = [...cart, cartItem];
      }

      setCart(newCart);
      localStorage.setItem(CART_KEY, JSON.stringify(newCart));
    }
  }
  /**
   * Função de chamada para API
   */
  async function getProducts() {
    try {
      // const response = await fetch("https://dummyjson.com/products");
      // const data = await response.json();
      const data = await api.get("/products");

      if (data.products && data.products.length > 0) {
        const productsFormated = data.products.map((product) => {
          return {
            id: product.id,
            title: product.title,
            price: product.price,
            category: product.category,
            thumbnail: product.thumbnail,
          };
        });

        setProducts(productsFormated);
      }
    } catch {
      setError(true);
    } finally {
      setIsLoading(false);
    }
    // // .then((response) => response.json())
    // .then((data) => {

    // })
    // .catch(() => {
    //   setError(true);
    //   // console.log(error);
    // });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const body = {
      title,
      price,
    };

    try {
      const data = await api.post("/products/add", body);
      // const response = await fetch("https://dummyjson.com/products/add", {
      //   method: "POST",
      //   headers: {
      //     "Content-type": "application/json",
      //   },
      //   body: JSON.stringify(body),
      // });
      if (data) {
        alert("Produto cadastrado com sucesso!");
      }
      // if (response.ok) {
      // }
    } catch {
      alert("Error! Não foi possivel cadastrar o produto!");
    }
  }

  // function handleOpenDialog() {
  //   document.querySelector("dialog").showModal();
  // }

  /** Recuperando dados do localStorage */
  useEffect(() => {
    const cartStorage = localStorage.getItem(CART_KEY);

    if (cartStorage) {
      const cartList = JSON.parse(cartStorage);

      setCart(cartList);
    }
  }, []);

  /** Recuperar produtos da api */
  useEffect(() => {
    // fetch("https://dummyjson.com/products", {
    //   method: "post",
    //   body: JSON.stringify({
    //     title: "teste",
    //     price: 250
    //   })
    // })
    getProducts();
  }, []);

  return (
    <>
      <div className="content-area">
        <Header />
        <main className="products-section">
          <div className="d-flex justify-content-between">
            <h1 className="section-title">Produtos</h1>
            {/* <button className="btn btn-primary" onChange={handleOpenDialog}>
              Novo produto
            </button> */}
          </div>

          <dialog className="my-dialog">
            <h2>Novo produto</h2>

            <form onSubmit={handleSubmit}>
              <input
                onChange={(event) => setTitle(event.target.value)}
                value={title}
                type="text"
                className="form-control"
                placeholder="Titulo do produto"
              />
              <input
                onChange={(event) => setPrice(+event.target.value)}
                value={price}
                type="number"
                className="form-control"
                placeholder="Preço"
              />

              <button className="btn btn-success">Cadastrar</button>
            </form>
          </dialog>

          <div className="filters">
            <div className="filters-btns">
              <button
                className={filterSelected === "all" ? "active" : undefined}
                onClick={() => setFilterSelected("all")}
              >
                All
              </button>
              <button
                className={filterSelected === "beauty" ? "active" : undefined}
                onClick={() => setFilterSelected("beauty")}
              >
                Beauty
              </button>
              <button
                className={
                  filterSelected === "fragrances" ? "active" : undefined
                }
                onClick={() => setFilterSelected("fragrances")}
              >
                Fragrances
              </button>
              <button
                className={
                  filterSelected === "furniture" ? "active" : undefined
                }
                onClick={() => setFilterSelected("furniture")}
              >
                Furniture
              </button>
              <button
                className={
                  filterSelected === "groceries" ? "active" : undefined
                }
                onClick={() => setFilterSelected("groceries")}
              >
                Groceries
              </button>
            </div>
            <select value={filterSelected} onChange={handleOnChange}>
              <option value="all">All</option>
              <option value="beauty">Beauty</option>
              <option value="fragrances">Fragrances</option>
              <option value="furniture">Furniture</option>
              <option value="groceries">Groceries</option>
            </select>
          </div>

          <div className="products-grid" id="products-list">
            {isLoading && (
              <>
                <ProductSkeleton />
                <ProductSkeleton />
                <ProductSkeleton />
                <ProductSkeleton />
                <ProductSkeleton />
                <ProductSkeleton />
              </>
            )}
            {productsFilters.map((product) => (
              <ProductItem
                key={`${product.id}-${product.title}`}
                title={product.title}
                price={product.price}
                category={product.category}
                thumbnail={product.thumbnail}
                onAddCart={() => handleAddCart(product.id)}
              />
            ))}
          </div>

          {error && (
            <div className="empty">
              <span>
                Houve um error! Nenhum produto encontrado no momento, tente mais
                tarde!
              </span>
            </div>
          )}
        </main>
      </div>

      <Cart items={cart} />
    </>
  );
}
