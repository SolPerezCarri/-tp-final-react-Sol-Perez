import { Routes, Route , BrowserRouter } from "react-router-dom";
import Index from "./Views/Index.jsx"
import Detalles from "./Views/Detalles.jsx"

function App () {

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element= {<Index/>} />
      <Route path="/pokemon/:id" element= {<Detalles/>} />
    </Routes>
    </BrowserRouter>
  )
}
export default App;