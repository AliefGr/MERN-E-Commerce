import { Link } from "react-router-dom";
import { priceFormat } from "../utlis";

const CardProdutc = ({ item }) => {
  return (
    <>
      <div className="card bg-base-200  shadow-sm" key={item._id}>
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{item.name}</h2>
          <h3>{priceFormat(item.price)}</h3>
          <p>{item.description.substring(0, 50)}</p>
          <div className="card-actions justify-end">
            <Link to={`/product/${item._id}`} className="btn btn-primary">Buy Now</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardProdutc;
