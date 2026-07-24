import Corporate from "./Clase4/Corporate"
import Cursos from "./Clase4/Cursos"
import Empleos from "./Clase4/Empleos"
import Footer from "./Clase4/Footer"
import Header from "./Clase4/Header"
import { Routes, Route, useRoutes } from "react-router-dom"
import Promocion from "./Clase4/Promocion"
import Curso from "./Clase4/Curso"
import Error404 from "./Clase4/Error404"

// Opción #1 => Definimos rutas con los Componentes Routes y Route
function App() {
  return (
    <>
      <Promocion />
      <Header />
      <Routes>
        <Route path={"/"} element={<Cursos />} />
        <Route path={"/cursos"} element={<Cursos />} />
        <Route path={"/curso/:id"} element={<Curso />} />
        <Route path={"/empleos"} element={<Empleos isLoggedIn={false} />} />
        <Route path={"/corporate"} element={<Corporate isLoggedIn={true} />} />
        <Route path={"*"} element={<Error404 />} />
      </Routes>
      <Footer />
    </>
  )
}

// Opción #2 => Utilizando el hook useRoutes y definiendo un array de objetos que incluye path y element
/* function App() {
  const routes = useRoutes([
    {path:"/", element:<Cursos />},
    {path:"/cursos", element:<Cursos />},
    {path:"/empleos", element:<Empleos isLoggedIn={false} />},
    {path:"/corporate", element:<Corporate isLoggedIn={true} />}
  ])

  return (
    <>
      <Promocion />
      <Header />
      {routes}
      <Footer />
    </>
  )
} */

export default App