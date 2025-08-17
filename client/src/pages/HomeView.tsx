import { useEffect, useState } from "react";
import customAPI from "../api";
import CardProdutc from "../components/CardProdutc";
import { useLoaderData } from "react-router-dom";
import Hero from "../components/Hero";
import { VanishList } from "../components/TodoList";

export const loader = async ({request}) => {
  const {data} = await customAPI.get('/product?limit=3')
  const products = data.data
  return {products}
}

const HomeView = () => {
  // const [product, setProduct] = useState([]);
  // const getProducts = async () => {
  //   try {
  //     const { data } = await customAPI.get("/product?limit=3");
  //     setProduct(data.data);
  //     console.log(data.data);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };
  // useEffect(() => {
  //   getProducts();
  // }, []);
  const {products} = useLoaderData()
  return (
    <>
      <div>
        <Hero/>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pt-20">
        {products.map((item) => (
          <CardProdutc item={item} key={item._id} />
        ))}
        <VanishList/>
      </div>
    </>
  );
};

export default HomeView;
