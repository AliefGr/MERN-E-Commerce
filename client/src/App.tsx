import "./App.css";
// component
import AboutView from "./pages/AboutView";
import HomeView from "./pages/HomeView";
import CartView from "./pages/CartView";
import OrderView from "./pages/OrderView";
import ProductView from "./pages/ProductView";
import LoginView from "./pages/auth/LoginView";
import RegisterView from "./pages/auth/RegisterView";
import { createBrowserRouter, RouterProvider, Routes } from "react-router-dom";
import PublicLayout from "./pages/layouts/PublicLayout";
import DetailProduct from "./pages/DetailProduct";
import { loader as HomeLoader } from "./pages/HomeView";
import {loader as ProductLoader}  from "./pages/ProductView"
import {action as LoginAction} from "./pages/auth/LoginView"
import {action as RegisterAction} from "./pages/auth/RegisterView"
import {store} from './store'

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout/>,
    children: [
      {
        index: true,
        element: <HomeView />,
        loader : HomeLoader,
      },
      {
        path : 'products',
        element : <ProductView/>,
        loader : ProductLoader,
      },
      {
        path : "product/:id",
        element : <DetailProduct/>
      },
      {
        path : 'orders',
        element : <OrderView />
      },
      {
        path : 'about',
        element : <AboutView />
      },
      {
        path : 'cart',
        element : <CartView />
      },
    ],
  },
  {
    path : '/login',
    element : <LoginView/>,
    action : LoginAction(store)
  },
  {
    path : '/register',
    element : <RegisterView/>,
    action : RegisterAction(store)
  }
]);
function App() {
  return <RouterProvider router={router} />
}
export default App;
