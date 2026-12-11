import {Route, Routes} from "react-router-dom";
import "./App.css";
// import Tailwind from "./components/Tailwind";
import NavBar from "./components/Header";
import About from "./components/About";
import AllProductLists from "./components/AllProductLists";
import ProductMoreDetail from "./components/ProductMoreDetail";
// import About from "./components/About";
// import NavBar from "./components/Header";

function App() {
    const number = 1024;

    const str = "This is teh props method class";

    const printUserName = (name) => {
        console.log("User Name ::", name);
    };

    return (
        <div className="App">
            {/* <h1>React</h1> */}
            {/* <NavBar></NavBar> */}
            {/* <About></About>
            <NavBar />             */}

            {/* <Tailwind></Tailwind> */}

            <Routes>
                {/* <Route path="" element={<About />}></Route> */}
                <Route path="/about" element={<NavBar num={number} string={str}></NavBar>}></Route>
                <Route path="/header" element={<About print={printUserName}></About>}></Route>
                <Route path="/lists" element={<AllProductLists />} />
                <Route path="/productList/:proName" element={<ProductMoreDetail />} />
                <Route />
            </Routes>
        </div>
        // <p></p>
    );
}

// Nice :

// About (data) -> AllProductList : Problem

// 2 ways solve :
// Parent Imtermediate : -> Props drilling

// Direct data pass : Parent  - Aboout file , Child:  AllProductLisst
export default App;
