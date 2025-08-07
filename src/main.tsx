import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
} from "react-router";
import Header from './components/layout/header/header.tsx';
import Footer from './components/layout/footer/footer.tsx';
import Home from './components/home/home-page.tsx';
import BooKingPage from './components/booking/booking-page.tsx';
import { ToastContainer } from 'react-toastify';

const Layout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <ToastContainer />
    </>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'reservations',
        element: <BooKingPage />
      }
    ]
  },
]);


createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />,
)
