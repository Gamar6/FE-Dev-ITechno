import React from "react";
import People from '../assets/people.svg'
import Clock from '../assets/clock.svg'
import Panah from '../assets/arrow.svg'


const edukasi = () => {
  return (
    <section id="edukasi" className="mt-[120px]">
      <div className="flex flex-col justify-center items-center bg-[#ECFAFB] py-[70px] px-[24px]">

        <div className="flex flex-col justify-center items-center text-center font-montserrat text-3xl font-bold text-[#29363D]">
          Artikel Edukasi
          <div className="flex justify-center items-center w-[100px] h-[3px] bg-[#00BDB6] mt-5 mb-8"></div>
        </div>
        
        <div className="font-montserrat text-[#627884] font-medium text-[16px] text-center">
            Dapatkan informasi lengkap dan tips praktis untuk mencegah stunting 
            <br className="hidden lg:block"/>dan mendukung tumbuh kembang optimal anak Anda.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:flex-row justify-center items-center gap-4 mt-9 lg:mt-11 max-w-[1200px]">
          
          <div className="p-6 bg-white rounded-xl shadow">
            <div className="flex justify-between">
              <div className="rounded-4xl bg-[#E0FCFF] px-[11px] py-[2px] font-montserrat font-semibold text-[12px] text-[#627884]">Pencegahan</div>
              <p className="font-montserrat text-[12px] font-medium text-[#627884]/70">15 Agustus 2025</p>
            </div>
            <h1 className="mt-5 font-montserrat font-semibold text-lg text-[#29363D]">1000 Hari Pertama Kehidupan: Periode Emas Mencegah Stunting</h1>
            <p className="mt-4 font-montserrat font-medium text-sm text-[#627884]">
              Memahami pentignya nutrisi optimal sejak kehamilan hingga anak
              berusia 2 tahun untuk mencegah stunting.
            </p>

            <div className="mt-2.5 flex gap-9">
              <div className="flex gap-[7px]">
                <img src={People} />
                <p className="text-[#627884] font-montserrat font-medium text-[12px]">Dr. Lorem ipsum</p>
              </div>
              <div className="flex gap-[7px]">
                <img src={Clock} />
                <p className="text-[#627884] font-montserrat font-medium text-[12px]">5 Menit</p>
              </div>
            </div>

            <div className="w-full rounded-xl bg-[#E0FCFF] border border-black/25 py-2 mt-4 flex gap-2.5 justify-center items-center">
              <p className="font-montserrat font-semibold text-sm text-[#29363D]">
                Baca Selengkapnya 
              </p>
              <img src={Panah} alt="panah" />
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <div className="flex justify-between">
              <div className="rounded-4xl bg-[#E0FCFF] px-[11px] py-[2px] font-montserrat font-semibold text-[12px] text-[#627884]">Resep</div>
              <p className="font-montserrat text-[12px] font-medium text-[#627884]/70">28 Juli 2025</p>
            </div>
            <h1 className="mt-5 font-montserrat font-semibold text-lg text-[#29363D]">Menu MPASI Anti Stunting: Resep Bergizi untuk Si Kecil</h1>
            <p className="mt-4 font-montserrat font-medium text-sm text-[#627884]">
              Kumpulan resep MPASI yang kaya protein dan nutrisi penting untuk
              mencegah stunting pada bayi 6-24 bulan.
            </p>

            <div className="mt-2.5 flex gap-9">
              <div className="flex gap-[7px]">
                <img src={People} />
                <p className="text-[#627884] font-montserrat font-medium text-[12px]">Chef Bergizi</p>
              </div>
              <div className="flex gap-[7px]">
                <img src={Clock} />
                <p className="text-[#627884] font-montserrat font-medium text-[12px]">9 Menit</p>
              </div>
            </div>

            <div className="w-full rounded-xl bg-[#E0FCFF] border border-black/25 py-2 mt-4 flex gap-2.5 justify-center items-center">
              <p className="font-montserrat font-semibold text-sm text-[#29363D]">
                Baca Selengkapnya
              </p>
              <img src={Panah} alt="panah" />
            </div>
          </div>

          <div className="p-6 bg-white rounded-xl shadow">
            <div className="flex justify-between">
              <div className="rounded-4xl bg-[#E0FCFF] px-[11px] py-[2px] font-montserrat font-semibold text-[12px] text-[#627884]">Deteksi Dini</div>
              <p className="font-montserrat text-[12px] font-medium text-[#627884]/70">02 September 2025</p>
            </div>
            <h1 className="mt-5 font-montserrat font-semibold text-lg text-[#29363D]">Mengenali Tanda-Tanda Stunting pada Anak</h1>
            <p className="mt-4 font-montserrat font-medium text-sm text-[#627884]">
              Pelajari ciri-ciri fisik dan perkembangan yang menunjukkan anak
              berisiko stunting untuk deteksi dini.
            </p>

            <div className="mt-2.5 flex gap-9">
              <div className="flex gap-[7px]">
                <img src={People} />
                <p className="text-[#627884] font-montserrat font-medium text-[12px]">Dr. Tumbuh Kembang</p>
              </div>
              <div className="flex gap-[7px]">
                <img src={Clock} />
                <p className="text-[#627884] font-montserrat font-medium text-[12px]">10 Menit</p>
              </div>
            </div>

            <div className="w-full rounded-xl bg-[#E0FCFF] border border-black/25 py-2 mt-4 flex gap-2.5 justify-center items-center">
              <p className="font-montserrat font-semibold text-sm text-[#29363D]">
                Baca Selengkapnya
              </p>
              <img src={Panah} alt="panah" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default edukasi;
