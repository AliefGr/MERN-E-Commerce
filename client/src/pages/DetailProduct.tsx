import { useParams } from "react-router-dom";
import customAPI from "../api";
import { useEffect, useState } from "react";
import { generateSelectAmount, priceFormat } from "../utlis";

const DetailProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState(1);

  const handleAmount = (e) => {
    setAmount(parseInt(e.target.value))
  }

  const handleCart = () => {
    console.log(amount)
  }
  const productData = async () => {
    const { data } = await customAPI.get(`/product/${id}`);
    // console.log(data)
    setProduct(data.data);
  };

  useEffect(() => {
    productData();
  }, []);
  return (
    <section>
      <div className="card lg:card-side bg-base-300 shadow-sm">
        <figure>
          <img
          className="w-[500px] h-[400px] object-cover"
            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
            alt="Movie"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{product.name}</h2>
          <p className="text-sm">{product.category}</p>
          <p className="">{priceFormat(product.price)}</p>
          <p className="badge badge-accent">Stock : {product.stock}</p>
          <p>{product.description}</p>
          <div className="card-actions justify-end">
            <div className=" flex flex-col gap-y-4 p-8">
              <label className="form-control">
                <label className="label" >
                  <span className="capitalize label-text">Amount</span>
                </label>
                <select name="amount" className="select select-bordered" onChange={handleAmount}>{generateSelectAmount(product.stock)}</select>
              </label>
            </div>
            <button className="btn btn-primary btn-lg" onClick={handleCart}>+ Add To Cart</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DetailProduct;
