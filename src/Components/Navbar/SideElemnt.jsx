import NavDoc4 from "../../assets/Icons/navDoc/navDoc4.png";
import DotMenu4 from "../../assets/Icons/dotmenu/dotmenu4.png";
import Settings19 from "../../assets/Icons/settings/setings19.png";

const SideElemnt = () => {
  return (
    <div className="flex items-center gap-2 lg:gap-4">
      
      {/* Profile image - always visible */}
      <img
        src={NavDoc4}
        alt="Dr. Jose Simmons"
        className="w-8 h-8 lg:w-12 lg:h-12 rounded-full object-cover"
      />

      {/* Profile text hidden on small screens */}
      <div className="hidden lg:flex flex-col">
        <h1 className="font-semibold text-[14px]">Dr. Jose Simmons</h1>
        <p className="text-gray-500 text-[12px]">General Practitioner</p>
      </div>

      {/* Settings and Menu icons */}
      <div className="flex items-center gap-2">
        <img
          src={Settings19}
          alt="Settings"
          className="w-5 h-5 lg:w-6 lg:h-6 cursor-pointer"
        />
        <img
          src={DotMenu4}
          alt="More options"
          className="  cursor-pointer"
        />
      </div>
    </div>
  );
};

export default SideElemnt;
