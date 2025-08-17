import { useLoaderData } from "react-router-dom"
import { useNavigate, useLocation } from "react-router-dom";

const Pagination = () => {
    const {pagination} = useLoaderData()
    const {page, totalPage} = pagination;
    const {search, pathname} = useLocation()
    const navigat = useNavigate()

    const handlePageChange = (number) => {
        // console.log(number)
        // console.log(search)
        // console.log(pathname)
        const searchParams = new URLSearchParams(search);
        searchParams.set("page", number)
        navigat(`${pathname}?${searchParams.toString()}`)
    }
    const pages = Array.from({length : totalPage}, (_, index) => {
        return index + 1
    })

  return (
    <>
        <div className="join">
            {pages.map((pageNumber) => {
                return (
                    <button className={`btn btn-md border-none join-item ${pageNumber === page ? "bg-primary" : ""}`} key={pageNumber} onClick={() => handlePageChange(pageNumber)}>{pageNumber}</button>
                )
            })}
        </div>
    </>
  )
}

export default Pagination