import React from 'react'
import { Element } from 'react-scroll';

const About = () => {
  return (
    <div>
      <Element name='second-section'>
      {/* <section class="bg-[#112D4E] text-[#E0E0E0] min-h-screen flex items-center justify-center"> */}
       <section class="bg-secondary text-[#E0E0E0] min-h-screen flex items-center justify-center">
  <div class="max-w-4xl text-center">
    <h1 class="text-4xl font-bold">
      Hi - I'm <span class="text-[#00E0C6]">John Doe</span>
    </h1>
    {/* <p class="text-[#A9B1C1] mt-4">
      Crafting innovative solutions to solve real-world problems.
    </p> */}
    <p class="text-[#CBD5E1] mt-4">
      Crafting innovative solutions to solve real-world problems.
    </p>
    <div class="mt-6 flex justify-center gap-4">
      {/* <button class="bg-[#00E0C6] text-[#0B132B] px-6 py-2 rounded-lg font-semibold hover:bg-[#00C4A7] transition">
        Hire Me
      </button> */}
      <button class="bg-[#7FDBDA] text-[#0B132B] px-6 py-2 rounded-lg font-semibold hover:bg-[#00C4A7] transition">
        Hire Me
      </button>
      <button class="bg-[#2C2F33] text-[#E0E0E0] px-6 py-2 rounded-lg hover:bg-[#1C2541] transition">
        LinkedIn Profile
      </button>
    </div>
  </div>
</section>
</Element>
</div>
  )
}

export default About