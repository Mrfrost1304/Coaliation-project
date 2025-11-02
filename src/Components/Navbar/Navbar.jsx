import Logo from '../../assets/Icons/TestLogo.svg'
import MenuBar from './MenuBar'
import SideElemnt from './SideElemnt'

const Navbar = () => {
  return (
    <>
    <nav className="w-full flex justify-center items-center py-2 lg:py-4 px-2 lg:px-0">
        <div className="w-full lg:w-[98%] h-auto lg:h-[72px] bg-white rounded-full px-3 lg:px-6 py-3 flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-0">
            <img src={Logo} alt="Logo" className="h-8 lg:h-12 w-auto lg:w-[211px] py-auto"/>
             <MenuBar></MenuBar>
             <SideElemnt></SideElemnt>
        </div>

    </nav>
    </>
  )
}

export default Navbar