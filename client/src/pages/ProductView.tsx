import { useLoaderData } from "react-router-dom"
import customAPI from "../api"
import Filter from "../components/Filter"
import CardProdutc from "../components/CardProdutc"
import Pagination from "../components/Pagination"

export const loader = async ({request}) => {
  const params = Object.fromEntries([
    ...new URL(request.url).searchParams.entries()
  ]);
  const {data}  = await customAPI.get("/product", {params : params})
  console.log(params)
  const products = data.data
  const pagination  = data.pagination
  // console.log(products)
  return {products, params, pagination}
}
const ProductView = () => {
  const {products, pagination} = useLoaderData()
  console.log(products)
  return (
    <>
      <Filter/>
      <h3 className="text-lg text-primary font-bold text-right my-3">Total : { (pagination?.totalProduct ?? 0) }  Product</h3>
      <div className="grid gap-4 md:grid-cols-3 grid-cols-2 lg:grid-cols-4 pt-20">
        {
          !products.length ? (
           <div className="col-span-full flex justify-center items-center">
             <h1 className="text-3xl  text-primary font-bold mt-5">Product yang anda cari tidak ditemukan!</h1>
           </div>
          ) : (
          products.map((item) => (
          <CardProdutc item={item} key={item._id} />
        )))}
      </div>
      <div className="mt-5 flex justify-center">
        <Pagination/>
      </div>
    </>
  )
}

export default ProductView