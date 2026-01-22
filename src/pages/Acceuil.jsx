import React from 'react'
import { Mail } from "lucide-react"
import me from "../assets/me.jpeg"

function Acceuil() {
  return (
    <div className='flex flex-col-reverse md:flex-row justify-center items-center bg-[#EFF4F0] w-full gap-10 md:gap-45 md:p-25' id="acceuil" >
      <div className='flex flex-col mt-5 md:mt-0 text-[#9c4141] max-w-xl'>
        <h1 className='text-4xl md:text-5xl font-bold text-center md:text-left mt-4 md:mt-0'>
          Bienvenue,<br />sur mon portfolio
        </h1>

        <p className='my-4 text-md text-center md:text-left'>
          <span className='text-[#9c3e3e] font-bold'>Fatima</span>  <span className='text-[#5C1A33] font-bold'>Gano</span>
          <span className='text-[#9c3e3e] font-bold'>
            {' '}– Développeuse Full Stack JavaScript
          </span><br />
          Je conçois des applications web modernes,<br />
          performantes et intuitives, utilisant React et Node.js.
        </p>
        <a
          href="#contact"
          className="
            inline-flex items-center gap-2
            bg-[#5C1A33] text-white
            px-6 py-3
            rounded-lg
            font-medium
            hover:bg-[#F3D1C1]
            transition
            md:w-fit
          "
        >
          <Mail className="w-5 h-5" />
          Contactez-moi
        </a>
      </div>
      <div className=' px-4 md:px-0 mt-15 md:mt-0 flex items-center justify-center'>
        <div className="relative w-72 h-86">
          {/* 1. La forme rose en arrière-plan (décalée) */}
          <div
            className="absolute inset-0 bg-[#FAD9D9] translate-x-3 translate-y-3"
            style={{ borderRadius: "140px 140px 20px 20px" }}
          ></div>
          {/* 2. Le cadre de l'image (Blanc avec bordure) */}
          <div
            className="absolute inset-0 overflow-hidden bg-white border-8 border-white shadow-2xl"
            style={{ borderRadius: "130px 130px 20px 20px" }}
          >
            <img
              src={me}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -right-6 bottom-16 flex flex-col gap-3">
            <div className="w-5 h-5 rounded-full bg-[#F3D1C1] shadow-sm"></div>
            <div className="w-5 h-5 rounded-full bg-[#D97E7E] shadow-sm"></div>
            <div className="w-5 h-5 rounded-full bg-[#5C1A33] shadow-sm"></div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Acceuil
