import { Outlet, useNavigate, useNavigation } from "react-router-dom";
import Header from "../../components/Header";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import Loading from "../../components/Loading";

const PublicLayout = () => {
  const navigation = useNavigation()
  const isPageLoading = navigation.state === 'loading'

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Nav />
      {isPageLoading ? (
        <Loading/>) : (
          <main className="mx-auto max-w-6xl px-8 py-20 ">
            <Outlet />
          </main>
        )
      }
      <footer className="mt-auto">
        <Footer />
      </footer>
    </div>
  );
};

export default PublicLayout;
