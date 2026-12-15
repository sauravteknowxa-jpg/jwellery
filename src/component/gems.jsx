import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";


function Gems() {
  return (
    <>
            
        <Navbar />
        <Outlet />
    </>
    
  )
}

export default Gems;