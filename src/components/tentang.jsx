import React from "react";
import Heart from "../assets/heart.svg";
import Grafik from "../assets/grafik.svg";
import Shield from "../assets/shield.svg";
import People2 from "../assets/people2.svg";

const tentang = () => {
  return (
    <section id="tentang" className="bg-[#F0FEFF] font-montserrat">
      <div className="flex flex-col justify-center items-center bg-[#ECFAFB] py-[80px] px-[24px]">

        <div className="text-[#29363D] text-3xl font-bold flex flex-col justify-center items-center">
          Apa itu Stunting?
          <div className="flex justify-center items-center w-[100px] h-[3px] bg-[#00BDB6] mt-5 mb-8"></div>
        </div>

        <div className="font-medium text-[16px] text-[#627884] text-center max-w-[730px]">
            Stunting adalah kondisi gagal tumbuh pada anak akibat kekurangan gizi kronis terutama dalam 1000 hari pertama kehidupan.
        </div>


        <div className="flex flex-col lg:flex-row gap-6 items-center max-w-[1200px]">
          <div className="">
            <div className="bg-white shadow rounded-xl py-6.5 px-6 lg:px-8 lg:py-[30px] flex flex-col gap-[15px]">
              <div className="font-bold text-[#29363D] text-2xl">Mengapa Stunting Penting Dicegah?</div>

              <div className="font-medium text-sm text-[#627884]">
                Stunting tidak hanya mempengaruhi tinggi badan anak, tetapi juga
                berdampak pada perkembangan otak, sistem kekebalan tubuh, dan
                kemampuan belajar.
              </div>
              <div className="font-medium text-sm text-[#627884]">
                Anak yang mengalami stunting berisiko mengalami kesulitan belajar,
                produktivitas rendah di masa dewasa, dan rentan terhadap penyakit
                tidak menular.
              </div>
              <div className="font-medium text-sm text-[#627884]">
                <span className="text-primary">Pencegahan stunting adalah investasi terbaik </span>
                untuk menciptakan generasi indonesia yang sehat, cerdas, dan
                produktif.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-9 lg:mt-11">
            <div className="bg-white p-5 flex flex-col justify-center items-center gap-4 rounded-xl">
              <img src={Shield} alt="perisai" />
              <div className="font-semibold text-lg text-[#29363D]">Pencegahan Dini</div>
              <div className="font-medium text-sm text-[#627884] text-center">
                Deteksi dan pencegahan stunting sejak masa kehamilan hingga 2
                tahun pertama kehidupan.
              </div>
            </div>

            <div className="bg-white p-5 flex flex-col justify-center items-center gap-4 rounded-xl">
              <img src={Heart} alt="love" />
              <div className="font-semibold text-lg text-[#29363D]">Nutrisi Seimbang</div>
              <div className="font-medium text-sm text-[#627884] text-center">
                Deteksi dan pencegahan stunting sejak masa kehamilan hingga 2
                tahun pertama kehidupan.
              </div>
            </div>

            <div className="bg-white p-5 flex flex-col justify-center items-center gap-4 rounded-xl">
              <img src={Grafik} alt="statis" />
              <div className="font-semibold text-lg text-[#29363D]">Pemantauan Berkala</div>
              <div className="font-medium text-sm text-[#627884] text-center">
                Sistem monitorting pertumbugan dan perkembangan anak secara
                konsisten.
              </div>
            </div>

            <div className="bg-white p-5 flex flex-col justify-center items-center gap-4 rounded-xl">
              <img src={People2} alt="prof" />
              <div className="font-semibold text-lg text-[#29363D]">Dukungan Keluarga</div>
              <div className="font-medium text-sm text-[#627884] text-center">
                Edukasi menyeluruh untuk seluruh anggota keluarga dalam mencegah
                stunting.
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default tentang;
