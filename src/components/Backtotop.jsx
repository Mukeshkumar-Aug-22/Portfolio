import React, { useEffect, useState } from 'react'
import { ChevronDoubleUpIcon } from '@heroicons/react/24/solid'

function MyComponent() {
  return (
    <div>
      <BeakerIcon className="size-6 text-blue-500" />
      <p>...</p>
    </div>
  )
}

const Backtotop = () => {

    const [scrollVisible, setScrollvisible] = useState(false);

    useEffect(() => {
        const toggleVisible = () => {
            if(window.scrollY > 300){
                setScrollvisible(true);
            }
            else{
                setScrollvisible(false);
            }
        };

        window.addEventListener("scroll",toggleVisible);
        return ()  => window.removeEventListener("scroll",toggleVisible);

    },[]);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

  return (
    <>
    {scrollVisible && (<button onClick={scrollToTop} className={`fixed bottom-6 right-6 bg-[#00E0C6] text-black p-3 cursor-pointer rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
  scrollVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
}`}
><ChevronDoubleUpIcon className='h-6 w-6'/></button>)}
    </>
  )
}

export default Backtotop;