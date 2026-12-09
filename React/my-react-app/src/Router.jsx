// function Navbar() {
//     const navigate = useNavigate();

// return (
//     <nav>
//         <ul>
//             <li>
//                 <button onClick={() => navigate("/")}>Home</button>
//             </li>
//             <li>
//                 <button onClick={() => navigate("/about")}>About</button>
//             </li>

//             <li>
//                 <button onClick={() => navigate("/contact")}>Contact</button>
//             </li>
//         </ul>
//     </nav>
// );
// }


// function Router() {
//     return (
//         <Router>
//             <Navbar/>

//             <Routes>
//                 <Route path="/" element={<Table1/>} />
//                 <Route path="/about" element={<h1>about Page</h1>} />
//                 <Route path="/contact" element={<h1>Contact Page</h1>} />
//             </Routes>
//         </Router>
//     );
// }

// export default Router;



import {
    BrowserRouter,
    Routes,
    Route,
    useNavigate
} from "react-router-dom";

import Table1 from "./Table1";
import About from "./About";
import Contact from "./Contact";
import Product from "./Product";

function Navbar() {

    const navigate = useNavigate();

    return (
        <nav className="navbar">
            <h2 className="logo">My Website</h2>

            <ul>
                <li>
                    <button onClick={() => navigate("/")}>
                        Home
                    </button>
                </li>

                <li>
                    <button onClick={() => navigate("/about")}>
                        About
                    </button>
                </li>

                <li>
                    <button onClick={() => navigate("/contact")}>
                        Contact
                    </button>
                </li>
                 <li>
                    <button onClick={() => navigate("/products")}>
                        Products
                    </button>
                </li>
            </ul>
        </nav>
    );
}

function AppRouter() {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>
                <Route path="/" element={<Table1 />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />

                  <Route path="/products" element={<Product />} />
                 
            </Routes>

        </BrowserRouter>
    );
}

export default AppRouter;



