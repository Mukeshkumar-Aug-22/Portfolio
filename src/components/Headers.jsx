// import React, { useState, useEffect, useRef, createContext } from 'react'
// import { Link } from 'react-scroll'
// import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'
// import { AnimatePresence, motion } from 'framer-motion'

// export const toggleContext = createContext()

// const Headers = ({ children }) => {
//   const [toggleTheme, setToggleTheme] = useState(false)
//   const [showNavbar, setShowNavbar] = useState(true)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const lastScrolly = useRef(0)

//   const handleNavBar = () => {
//     if (window.innerWidth <= 768) {
//       setToggleTheme(false)
//     }
//   }

//   useEffect(() => {
//     const handlescroll = () => {
//       if (window.innerWidth < 768) return
//       const currentScroll = window.scrollY
      
//       // Check if scrolled past 50px
//       setIsScrolled(currentScroll > 50)
      
//       // Show/hide navbar on scroll direction
//       setShowNavbar(currentScroll < lastScrolly.current || currentScroll < 50)
//       lastScrolly.current = currentScroll
//     }

//     const handleResize = () => {
//       if (window.innerWidth < 768) {
//         setShowNavbar(false)
//         setToggleTheme(false)
//         window.removeEventListener('scroll', handlescroll)
//       } else {
//         setShowNavbar(true)
//         window.addEventListener('scroll', handlescroll)
//       }
//     }

//     if (window.innerWidth >= 768) {
//       window.addEventListener('scroll', handlescroll)
//     }
//     window.addEventListener('resize', handleResize)

//     return () => {
//       window.removeEventListener('scroll', handlescroll)
//       window.removeEventListener('resize', handleResize)
//     }
//   }, [])

//   const navItems = [
//     { id: 'home', label: 'Home' },
//     { id: 'about', label: 'Skills' },
//     { id: 'project', label: 'Projects' },
//     { id: 'contact', label: 'Contact' },
//     { id: 'footer', label: 'Footer' },
//   ]

//   return (
//     <toggleContext.Provider value={{ setToggleTheme }}>
//       <header 
//         className={`fixed top-0 left-0 w-full h-[68px] backdrop-blur-3xl z-50 transition-all duration-500 ${
//           showNavbar || window.innerWidth < 768 
//             ? 'translate-y-0 opacity-100' 
//             : '-translate-y-full opacity-0'
//         }`}
//         style={{
//           backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.7)' : '#0a0a0a',
//           backdropFilter: isScrolled ? 'blur(16px)' : 'none',
//           WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
//           borderBottom: isScrolled 
//             ? '1px solid rgba(255, 255, 255, 0.08)' 
//             : '1px solid rgba(255, 255, 255, 0.05)',
//           transition: 'all 0.4s ease',
//         }}
//       >
//         <div className="relative h-full flex justify-between items-center px-12 text-[#E8F0FF]">
//           <a href="#" className="text-3xl font-bold text-[#E8F0FF] bg-clip-text">
//             MukeshKumar
//           </a>

//           <nav className="hidden md:block">
//             <ul className="flex gap-10 px-2 cursor-pointer text-white">
//               {navItems.map((item) => (
//                 <li key={item.id}>
//                   <Link
//                     to={item.id}
//                     duration={340}
//                     offset={-50}
//                     smooth={true}
//                     className="relative pb-1 text-lg font-medium after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00E0C6] after:transition-all after:duration-300 hover:after:w-full"
//                   >
//                     {item.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </nav>

//           {/* Mobile Navbar */}
//           <AnimatePresence>
//             {toggleTheme && (
//               <motion.nav
//                 initial={{ maxHeight: 0, opacity: 0 }}
//                 animate={{ maxHeight: 400, opacity: 1 }}
//                 exit={{ maxHeight: 0, opacity: 0 }}
//                 transition={{ duration: 0.3, ease: 'easeInOut' }}
//                 className="fixed top-[68px] left-0 w-full overflow-hidden"
//                 style={{
//                   backgroundColor: '#0a0a0a',
//                   borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
//                 }}
//               >
//                 <ul className="flex flex-col py-4">
//                   {navItems.map((item) => (
//                     <li key={item.id}>
//                       <Link
//                         onClick={handleNavBar}
//                         to={item.id}
//                         duration={380}
//                         offset={-25}
//                         smooth={true}
//                         className="block px-6 py-3 text-white hover:bg-[#00E0C6]/10 hover:text-[#00E0C6] transition-colors"
//                       >
//                         {item.label}
//                       </Link>
//                     </li>
//                   ))}
//                 </ul>
//               </motion.nav>
//             )}
//           </AnimatePresence>

//           <button
//             onClick={() => setToggleTheme(!toggleTheme)}
//             className="cursor-pointer block md:hidden text-white"
//           >
//             {toggleTheme ? (
//               <XMarkIcon className="h-6 w-6" />
//             ) : (
//               <Bars3Icon className="h-6 w-6" />
//             )}
//           </button>
//         </div>
//       </header>

//       <div className="pt-[68px]">{children}</div>
//     </toggleContext.Provider>
//   )
// }

// export default Headers








import React, { useState, useEffect, useRef, createContext } from 'react'
import { Link } from 'react-scroll'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'
import { AnimatePresence, motion } from 'framer-motion'

export const toggleContext = createContext()

const Headers = ({ children }) => {
  const [toggleTheme, setToggleTheme] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const [isScrolled, setIsScrolled] = useState(false)
  const lastScrolly = useRef(0)

  const handleNavBar = () => {
    if (window.innerWidth <= 768) {
      setToggleTheme(false)
    }
  }

  useEffect(() => {
    const handlescroll = () => {
      if (window.innerWidth < 768) return
      const currentScroll = window.scrollY
      
      setIsScrolled(currentScroll > 50)
      setShowNavbar(currentScroll < lastScrolly.current || currentScroll < 50)
      lastScrolly.current = currentScroll
    }

    const handleResize = () => {
      if (window.innerWidth < 768) {
        setShowNavbar(false)
        setToggleTheme(false)
        window.removeEventListener('scroll', handlescroll)
      } else {
        setShowNavbar(true)
        window.addEventListener('scroll', handlescroll)
      }
    }

    if (window.innerWidth >= 768) {
      window.addEventListener('scroll', handlescroll)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('scroll', handlescroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Skills' },
    { id: 'project', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
    { id: 'footer', label: 'Footer' },
  ]

  return (
    <toggleContext.Provider value={{ setToggleTheme }}>
      <header 
        className={`fixed top-0 left-0 w-full h-[60px] backdrop-blur-3xl z-50 transition-all duration-500 ${
          showNavbar || window.innerWidth < 768 
            ? 'translate-y-0 opacity-100' 
            : '-translate-y-full opacity-0'
        }`}
        style={{
          backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.7)' : '#0a0a0a',
          backdropFilter: isScrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
          borderBottom: isScrolled 
            ? '1px solid rgba(255, 255, 255, 0.08)' 
            : '1px solid rgba(255, 255, 255, 0.05)',
          transition: 'all 0.4s ease',
        }}
      >
        {/* CHANGE 1: Reduced padding from px-12 to px-6 sm:px-8 lg:px-10 */}
        <div className="relative h-full flex justify-between items-center px-6 sm:px-8 lg:px-10 text-[#E8F0FF]">
          <a href="#" className="text-2xl sm:text-3xl font-bold text-[#E8F0FF] bg-clip-text">
            MukeshKumar
          </a>

          {/* CHANGE 2: Reduced gap from gap-10 to gap-6 lg:gap-8 */}
          <nav className="hidden md:block">
            <ul className="flex gap-6 lg:gap-2 cursor-pointer text-white">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.id}
                    duration={340}
                    offset={-50}
                    smooth={true}
                    // CHANGE 3: Reduced text size from text-lg to text-sm lg:text-base
                    className="relative pb-1 text-sm lg:text-base font-medium after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#00E0C6] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <AnimatePresence>
            {toggleTheme && (
              <motion.nav
                initial={{ maxHeight: 0, opacity: 0 }}
                animate={{ maxHeight: 400, opacity: 1 }}
                exit={{ maxHeight: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="fixed top-[60px] left-0 w-full overflow-hidden"
                style={{
                  backgroundColor: '#0a0a0a',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <ul className="flex flex-col py-2">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <Link
                        onClick={handleNavBar}
                        to={item.id}
                        duration={380}
                        offset={-25}
                        smooth={true}
                        // CHANGE 4: Reduced padding from py-3 to py-2
                        className="block px-6 py-2 text-white hover:bg-[#00E0C6]/10 hover:text-[#00E0C6] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>

          <button
            onClick={() => setToggleTheme(!toggleTheme)}
            className="cursor-pointer block md:hidden text-white"
          >
            {toggleTheme ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </header>

      <div className="pt-[60px]">{children}</div>
    </toggleContext.Provider>
  )
}

export default Headers