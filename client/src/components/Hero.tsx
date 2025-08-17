import { Link, useLoaderData } from "react-router-dom"

const Hero = () => {
  const {products} = useLoaderData()
  return (
    <>
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <div className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          <h1>Selamat Datang di Shop</h1>
          <p className="mt-8 mx-w-xl text-lg leading-8">
            Dimana kalian bisa mencari kebutuhan anda disini, ini cuaman development!
          </p>
          <button className="btn btn-primary">
            <Link to="/products">Product Kami</Link>
          </button>
        </div>
        <div className="carousel carousel-center bg-neutral rounded-box max-w-md space-x-4 p-4">
          <div className="carousel-item">
            {products.map(item => (
              <img
                src={item.image}
                className="rounded-box" />
            )
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero