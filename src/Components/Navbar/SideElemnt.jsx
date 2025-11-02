import NavDoc4 from "../../assets/Icons/navDoc/navDoc4.png";

import DotMenu4 from "../../assets/Icons/dotmenu/dotmenu4.png";

import Settings19 from "../../assets/Icons/settings/setings19.png";


const SideElemnt = () => {
  return (
    <>
      <div className="flex items-center gap-2 lg:gap-4">
        <img 
          src={NavDoc4} 
          alt="Dr. Jose Simmons" 
          className="w-8 h-8 lg:w-12 lg:h-12 rounded-full object-cover"
        />
        <div className="hidden lg:flex flex-col pr-2 text-[14px]">
          <h1 className=" body-emphasized-14">Dr. Jose Simmons</h1>
          <p className=" body-secondary-14">General Practitioner</p>
        </div>
        <div className="flex items-center gap-2 lg:gap-3">
          <img 
            src={Settings19} 
            alt="Settings" 
            className="w-4 h-4 lg:w-auto lg:h-auto cursor-pointer"
          />
          <img 
            src={DotMenu4} 
            alt="More options" 
            className="  cursor-pointer"
          />
        </div>
      </div>
    </>
  );
};

export default SideElemnt;
