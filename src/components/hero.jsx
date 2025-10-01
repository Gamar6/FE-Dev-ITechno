import Bintang from '../assets/Vector.svg'
import Love from '../assets/Love.svg'
import Guard from '../assets/Guard.svg'
import Stat from '../assets/Stat.svg'
import panah from '../assets/panah.svg'
import PlayBtn from '../assets/PlayBtn.svg'
import LoveFill from '../assets/LoveFill.svg'
import GuardWhite from '../assets/GuardWhite.svg'
import imghero from '../assets/imghero.svg'

function Hero() {
  return (
    <section
      id="beranda"
      className="min-h-screen bg-primary/10 flex items-center px-6 lg:px-[10rem] py-10"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full lg:mt-20">
        {/* Bagian Teks */}
        <div className="flex flex-col justify-center space-y-6 order-1 lg:order-none">
          <div className="flex gap-1 bg-[#00BDB6]/10 text-[#00BDB6] font-bold text-sm rounded-full py-2 px-4 w-max">
            <img src={Bintang} alt="" /> #CegahStuntingIndonesia
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl lg:text-7xl font-extrabold text-black">Cegah Stunting,</h1>
            <h1 className="text-4xl lg:text-7xl text-[#00BDB6] font-extrabold">
              Wujudkan Generasi Kuat
            </h1>
          </div>

          <p className="text-gray-800 text-base lg:text-lg">
            Bersama kita ciptakan masa depan yang lebih sehat untuk anak-anak Indonesia. Dapatkan
            informasi lengkap tentang pencegahan stunting dan nutrisi yang tepat.
          </p>

          <div className="flex flex-wrap gap-3">
            <div className="flex gap-1 bg-white font-medium text-black/75 rounded-full shadow-xl py-2 px-4 w-max">
              <img src={Love} alt="" /> Kesehatan
            </div>
            <div className="flex gap-1 bg-white font-medium text-black/75 rounded-full shadow-xl py-2 px-4 w-max">
              <img src={Guard} alt="" /> Pencegahan Dini
            </div>
            <div className="flex gap-1 bg-white font-medium text-black/75 rounded-full shadow-xl py-2 px-4 w-max">
              <img src={Stat} alt="" /> Pertumbuhan Optimal
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white px-6 py-3 rounded-2xl text-lg shadow-md hover:bg-blue-700">
              Pelajari Sekarang
            </button>
            <button className="border-2 border-primary text-primary px-6 py-3 rounded-2xl text-lg shadow-md hover:bg-gray-800 hover:text-white">
              Tentang Stunting
            </button>
          </div>
        </div>

        {/* Bagian Gambar */}
        <div className="flex justify-center order-2 lg:order-none">
          <div className="relative w-full max-w-[500px]">
            {/* Gambar */}
            <img src={imghero} alt="Hero" className="w-full h-auto" />

            {/* Badge kanan atas */}
            <div className="flex gap-1 absolute top-2 right-2 px-3 py-2 text-xs lg:text-lg rounded-2xl text-white bg-[#22C35D] font-bold transform -rotate-6 shadow-lg">
              <img src={LoveFill} alt="" className="w-4 lg:w-6" /> Anak Sehat
            </div>

            {/* Badge kiri bawah */}
            <div className="flex gap-1 absolute bottom-2 left-2 px-3 py-2 text-xs lg:text-lg rounded-2xl text-white bg-primary font-bold transform rotate-6 shadow-lg">
              <img src={GuardWhite} alt="" className="w-4 lg:w-6" /> Generasi Kuat
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
