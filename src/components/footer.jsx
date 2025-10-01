import React from 'react'
import Instagram from '../assets/instagram.svg'
import Linkedin from '../assets/linkedin.svg'
import Youtube from '../assets/youtube.svg'

const footer = () => {
  return (
    <section id='footer' className='bg-[#1F2937] py-[40px]'>
      <div className="lg:flex lg: justify-center">
        <div className="px-6 max-w-[540px]">
            <h1 className='font-bold text-2xl font-montserrat text-[#00BDB6]'>Langkah Sehat</h1>
            <p className='font-medium font-montserrat text-[16px] text-[#627884] mt-2.5 mb-4'>Bersama membangun generasi Indonesia yang sehat, cerdas, dan kuat.
                Dapatkan informasi terpercaya tentang pencegahan stunting dan kesehatan
                anak dari para ahli.
            </p>
            <div className="flex gap-4">
                <a className='w-[40px]'>
                    <img src={Instagram} />
                </a>
                <a className='w-[40px]'>
                    <img src={Linkedin} />
                </a>
                <a className='w-[40px]'>
                    <img src={Youtube} />
                </a> 
            </div>   
        </div>
        
        <div className="w-full border-[1px] border-[#515E64] my-[35px] lg:hidden"></div>

        <div className="font-montserrat px-6 text-[16px]">
            <h1 className='font-bold text-[#00BDB6]'>Menu Utama</h1>
            <div className="flex flex-col gap-2 mt-5 text-[#627884]">
              <a href='#beranda'>Beranda</a>
              <a href='#tentang'>Tentang Stunting</a>
              <a href='#kalkulator'>Kalkulator Gizi</a>
              <a href='#quiz'>Quiz Edukasi</a>
              <a href='#edukasi'>Artikel Edukasi</a>
              <a href='#kontak'>Kontak</a>
            </div>
        </div>

        <div className="w-full border-[1px] border-[#515E64] my-[35px] lg:hidden"></div>

        <div className="font-montserrat px-6 text-[16px]">
            <h1 className='font-bold text-[#00BDB6]'>Dukungan</h1>
            <div className="flex flex-col gap-2 mt-5 text-[#627884]">
              <a href='#'>Hubungi Kami</a>
              <a href='#'>Panduan Penggunaan</a>
              <a href='#'>FAQ</a>
            </div>
        </div>
      </div>

      <div className="w-full border-[1px] border-[#515E64] my-[35px]"></div>

      <div className="font-montserrat font-medium text-sm text-[#627884] text-center">
        &copy; 2025 Langkah Sehat, Wujudukan Generasi Emas Indonesia!. All rights reserved.
      </div>
   </section>

  )
}

export default footer