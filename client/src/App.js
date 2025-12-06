import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './Components/Layout'
import Login from "./features/auth/Login"
import Register from './features/auth/Register'
import ItemList from './features/item/ItemList';
import BasketList from './features/basket/BasketList';


function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path='/' element={<Layout></Layout>}>
            <Route path="/Products" element={<ItemList/>} />
            <Route path="/Basket" element={<BasketList/>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/category/:categoryName" element={<ItemList/>}/>
            <Route path='/Logout' element={<h1>good by!!</h1>} />
          </Route>
        </Routes>
      </Router>
      
    </div>
  );
}

export default App;
