import Corporate from "./Clase4/Corporate"
import Cursos from "./Clase4/Cursos"
import Empleos from "./Clase4/Empleos"
import Footer from "./Clase4/Footer"
import Header from "./Clase4/Header"
import { Routes, Route, useRoutes } from "react-router-dom"
import Promocion from "./Clase4/Promocion"
import Curso from "./Clase4/Curso"
import Error404 from "./Clase4/Error404"
import Layout from "./Clase6/Layout"
import WithPosts from "./Clase6/withPosts"
import ThemeContextProvider from "./Clase6/context/ThemeContext"
import CartContextProvider from "./Clase6/context/CartContext"
import Carrito from "./Clase6/Carrito"
import APIXml from "./Clase7/APIXml"
import APIFetch from "./Clase7/APIFetch"
import APIAxios from "./Clase7/APIAxios"

function App() {
  return (
    <>
    <CartContextProvider>
      <ThemeContextProvider>
        <Promocion />
        <Header />
        <Routes>
          <Route path={"/"} element={<APIAxios />} />
          <Route path={"/cursos"} element={<Cursos />} />
          <Route path={"/curso/:id"} element={<Curso />} />
          <Route path={"/empleos"} element={<Empleos isLoggedIn={false} />} />
          <Route path={"/corporate"} element={<Corporate isLoggedIn={true} />} />
          <Route path={"/carrito"} element={<Carrito />} />
          <Route path={"*"} element={<Error404 />} />
        </Routes>
        <Footer />
        </ThemeContextProvider>
      </CartContextProvider>
    </>
  )
}

export default App