import {React, useState} from 'react'
import Hamburger from '../assets/burger-menu.svg'
import xsymbol from '../assets/x-symbol.svg'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Beranda");

  const menus = ["Beranda", "Tentang", "Kalkulator", "Quiz", "Edukasi", "Kontak"];

  return (
    <nav className='flex justify-between items-center px-8 py-4 lg:px-32 shadow fixed w-full z-50 bg-white'>
      <div className="font-montserrat text-primary font-bold text-2xl">Langkah Sehat</div>
      <button onClick={() => setIsOpen(!isOpen)} className='max-w-[40px] lg:hidden cursor-pointer'>
        <img src={Hamburger} />
      </button>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50" 
        />
      )}

      <div className={`fixed top-0 right-0 h-full w-3/4 bg-[#F0FEFF] transform ${isOpen ? "translate-x-0" : "translate-x-full"} transition-transform duration-800 ease-in-out`}>
        <button onClick={() => setIsOpen(false)} className="absolute top-7 right-10 text-black max-w-[20px] cursor-pointer">
          <img src={xsymbol} />
        </button>

        <ul className="mt-16 space-y-4 text-[16px] p-6 font-montserrat font-semibold">
          {menus.map((menu) => (
            <li key={menu}>
              <a
                href={`#${menu.toLowerCase()}`} 
                onClick={() => {
                  setActiveMenu(menu);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-md transition ${
                  activeMenu === menu
                    ? "bg-[#00BDB6] text-white"
                    : "hover:bg-[#E0FCFF]"
                }`}
              >
                {menu}
              </a>
            </li>
          ))}
        </ul>

      </div>

      <ul className="hidden lg:flex xl:space-x-6 font-montserrat font-semibold">
        {menus.map((menu) => (
          <li key={menu}>
            <a
              href={`#${menu.toLowerCase()}`} 
              onClick={() => {
                setActiveMenu(menu);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 rounded-md transition ${
                activeMenu === menu
                  ? "text-[#00BDB6]"
                  : "hover:text-[#00BDB6]"
              }`}
            >
              {menu}
              <div className="hidden w-full border border-[#00BDB6]"></div>
            </a>
          </li>
        ))}
      </ul>    

    </nav>
  );
}

export default Navbar