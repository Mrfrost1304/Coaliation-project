import React, { useState } from 'react'
import HomeIcon from '../../assets/Icons/MenuBar/home_FILL0_wght300_GRAD0_opsz24.svg'
import ChatIcon from '../../assets/Icons/MenuBar/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg'
import CreditCardIcon from '../../assets/Icons/MenuBar/credit_card_FILL0_wght300_GRAD0_opsz24.svg'
import GroupIcon from '../../assets/Icons/MenuBar/group_FILL0_wght300_GRAD0_opsz24.svg'
import CalendarIcon from '../../assets/Icons/MenuBar/calendar_today_FILL0_wght300_GRAD0_opsz24.svg'

const MenuBar = () => {
  const [activeItem, setActiveItem] = useState('Patients');

  const menuItems = [
    { name: 'Overview', icon: HomeIcon },
    { name: 'Patients', icon: GroupIcon },
    { name: 'Schedule', icon: CalendarIcon },
    { name: 'Message', icon: ChatIcon },
    { name: 'Transactions', icon: CreditCardIcon }, 
  ];

  return (
    <div className=" hidden      lg:flex items-center gap-2 lg:gap-4 overflow-x-auto no-scrollbar">
      {menuItems.map((item) => {
        const isActive = item.name === activeItem;

        return (
          <div
            key={item.name}
            onClick={() => setActiveItem(item.name)}
            className={`flex items-center gap-1 lg:gap-2 px-2 lg:px-4 py-2 rounded-full cursor-pointer transition-all whitespace-nowrap
              ${isActive 
                ? 'bg-[#01F0D0] text-[#072635]'
                : 'text-gray-600 hover:text-gray-900'}
            `}
          >
            <img
              src={item.icon}
              alt={item.name}
              className="w-5 h-5 object-contain"
            />
            <span className="font-medium text-xs sm:text-sm">{item.name}</span>
          </div>
        );
      })}
    </div>
  )
}

export default MenuBar
