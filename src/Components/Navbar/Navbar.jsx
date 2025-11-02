import Logo from '../../assets/Icons/TestLogo.svg'
import MenuBar from './MenuBar'
import SideElemnt from './SideElemnt'

const Navbar = () => {
  return (
    <>
    <nav className="w-full flex justify-center items-center  py-4">
        <div className="left-4 w-[98%] h-[72px] bg-white rounded-full px-6 py-3 flex items-center justify-between">
            <img src={Logo} alt="Logo" className="h-12 w-[211px] py-auto"/>
             <MenuBar></MenuBar>
             <SideElemnt></SideElemnt>
        </div>

    </nav>
    </>
  )
}

export default Navbar