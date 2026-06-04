


import FooterPage from "./Footer/Footer"
import Navbar from "./NavBar/NavBar"





const Container = ({ children }) => {
  return (
    <>
     <div>
      <Navbar/>
        {children}
      <FooterPage/>

      </div> 
    </>
  )
}

export default Container
