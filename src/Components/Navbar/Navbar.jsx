import Logo from '../../assets/Icons/TestLogo.svg'
import MenuBar from './MenuBar'
import SideElemnt from './SideElemnt'

const Navbar = () => {
  return (
    <nav className="w-full flex justify-center items-center py-2 lg:py-4 px-2 lg:px-0">
      <div className="w-full lg:w-[98%] bg-white rounded-full px-3 lg:px-6 py-2 lg:py-3 flex items-center justify-between gap-3">
        
        {/* Logo */}
        <img 
          src={Logo} 
          alt="Logo" 
          className="h-6 sm:h-7 lg:h-10 w-auto"
        />

        {/* Menu in center */}
        <MenuBar />

        {/* Right Side Icons & Profile */}
        <SideElemnt />
      </div>
    </nav>
  )
}

export default Navbar
