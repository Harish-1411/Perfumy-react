import Navbar from "./component/Navbar"
import Search from "./component/Search"
import Products from "./component/Products"
import About from "./component/About"
import Footer from "./component/Footer"

function App()
{
   return(
    <div>
       <Navbar></Navbar>
       <Search></Search>
       <Products></Products>
       <About></About>
       <Footer></Footer> 
    </div>
   )
}

export default App