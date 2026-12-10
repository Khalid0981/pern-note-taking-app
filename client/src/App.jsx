import {Route, Routes} from "react-router";

import Create from "./pages/Create.jsx";
import Home from "./pages/Home.jsx";
import Detail from "./pages/Detail.jsx";

function App() {

  return (
    <div data-theme="forest">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/create" element={<Create/>}/>
        <Route path="/note/:id" element={<Detail/>}/>
      </Routes>
    </div>
  )
}

export default App