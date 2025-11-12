import React, { useState, useEffect, useRef, createContext } from 'react'
import { Link } from 'react-scroll';
import {Bars3Icon} from '@heroicons/react/24/solid'
import { AnimatePresence, motion } from 'framer-motion';

export const toggleContext = createContext();

const Headers = ( {children} ) => {
    const [toggleTheme, setToggleTheme] = useState(false);
    
    const [showNavbar, setShowNavbar] = useState(true);

    const lastScrolly = useRef(0);

    // Navbar close once we click any Menu list 

    const handleNavBar = () => {
      if(window.innerWidth <= 768) {
        setToggleTheme(false);
      };
    };

    useEffect(() => {
      const handlescroll = () => {
        if(window.innerWidth < 768) return; // skip for Mobile

        const currentScroll = window.scrollY;

        //Show navbar when scrolling up or Near Top
        setShowNavbar(currentScroll < lastScrolly.current || currentScroll < 50);  //200pix <= 0 is false showNavbar becomes true --> navbar appears

        lastScrolly.current = currentScroll;

      };

      const handleResize = () => {
        if(window.innerWidth < 768) {
          setShowNavbar(false);  // Hide on Mobile by default
          setToggleTheme(false);
          removeEventListener("scroll",handlescroll); // Remove scroll Event on Mobile view 
        }
        else{   // Applied only on Desktop screen
          setShowNavbar(true);
          // setToggleTheme(false);
          window.addEventListener("scroll",handlescroll);
        }
      };

      //INITIAL SETUP

      if(window.innerWidth >= 768) {
        window.addEventListener("scroll",handlescroll);
      }

      window.addEventListener("resize",handleResize);

      //  CLEAN UP

      return () => {
        window.removeEventListener("scroll",handlescroll);
        window.removeEventListener("resize",handleResize);

      };

    }, []);

  return (
    <toggleContext.Provider value={{ setToggleTheme }}>
      <header className={` flex justify-between px-5 py-2 fixed top-0 left-0 w-full z-50 bg-primary text-white transition-all duration-500 ${showNavbar || window.innerWidth < 768 ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}>
        <a href="#" className='text-xl text-primary font-bold px-6'>MukeshKumar</a>
        <nav className='hidden md:block px-2'>
        <ul className='flex gap-8 cursor-pointer text-white'>
            <li><Link to="home" duration={400} delay={0} offset={-50} smooth={true} className="relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00E0C6] after:transition-all after:duration-300 hover:after:w-full">Home</Link></li>
            <li><Link to="about" duration={400} delay={0} offset={-50} smooth={true} className="relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00E0C6] after:transition-all after:duration-300 hover:after:w-full">About</Link></li>
            <li><Link to="contact" duration={400} delay={0} offset={-50} smooth={true} className="relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00E0C6] after:transition-all after:duration-300 hover:after:w-full">Contact</Link></li>
            <li><Link to="footer" duration={400} delay={0} offset={-50} smooth={true} className="relative pb-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00E0C6] after:transition-all after:duration-300 hover:after:w-full">Footer</Link></li>
        </ul>
        </nav>

        {/* Mobile Navbar */}  
        <AnimatePresence>
        {toggleTheme && (<motion.nav 
        initial = {{ maxHeight: 0, opacity:0 }}
        animate = {{ maxHeight: 400, opacity: 1 }}
        exit={{ maxHeight: 0, opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className={`fixed top-11 left-0 w-full overflow-hidden`}>
        <ul className='flex flex-col mobile-nav'>
            <li><Link onClick={handleNavBar} to="home" duration={500} delay={0} offset={-25} smooth={true}>Home</Link></li>
            <li><Link onClick={handleNavBar} to="about" duration={500} delay={0} offset={-25} smooth={true}>About</Link></li>
            <li><Link onClick={handleNavBar} to="contact" duration={500} delay={0} offset={-25} smooth={true}>Contact</Link></li>
            <li><Link onClick={handleNavBar} to="footer" duration={500} delay={0} offset={-25} smooth={true}>Footer</Link></li>
        </ul>
        </motion.nav>)}
        </AnimatePresence>
        <button onClick={() => setToggleTheme(!toggleTheme)} className='cursor-pointer block md:hidden'><Bars3Icon className='h-6 text-white'/></button>
      </header>
      {children}
    </toggleContext.Provider>
  )
}

export default Headers;
