import { Link, useLoaderData, useLocation, useNavigate } from "react-router-dom"
import FormInput from "./form/FormInput"
import FormSelect from "./form/FormSelect"

const Filter = () => {
  const {params} = useLoaderData()
  const {name, category} = params;
    const categories = ["sapatu", "baju", "celana", "kemeja"]
  return (
    <form method="get" className="bg-base-200 rounded-md px-8 py-4 grid gap-4 grid-cols-2 items-center ">
        <FormInput 
            label="Search Product"
            type="search"
            name="name"
            defaultValue={name}
        />
        <FormSelect label="Select Category" name="category" list={categories} defaultValue={category} />
        <button className="btn btn-primary ">Search</button>
        <Link to="/products" className="btn btn-accent">Reset</Link>
    </form>
  )
}

export default Filter