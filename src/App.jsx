import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from 'react-router-dom';

// Import your components from the 'pages' directory
import About from './pages/About';
import Cart from './pages/Cart';
import Collection from './pages/Collection';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Login from './pages/Login';
import Order from './pages/Order';
import Placeorder from './pages/Placeorder';
import Product from './pages/Product'; // Ensure this path is correct
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import SeacrchBar from "./component/SeacrchBar";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Register from "./pages/Register";

function App() {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] g:px-[9vw]">
      <ToastContainer/>
      <Navbar />
      <SeacrchBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/order' element={<Order />} />
        <Route path='/placeorder' element={<Placeorder />} />
        <Route path='/product/:productId' element={<Product />} /> {/* Fixed route to accept productId */}
        <Route path='/register' element={<Register />} />

      </Routes>
      <Footer />
    </div>
  );
}

export default App;