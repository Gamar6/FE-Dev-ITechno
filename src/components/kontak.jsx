import React from "react";
import Mail from "../assets/mail.svg";
import Telp from "../assets/telp.svg";
import Location from "../assets/location.svg";
import Send from "../assets/group.svg";

const kontak = () => {
  return (
    <section id="kontak" className="font-montserrat">
      <div className="py-16 px-6 lg:px-[10rem] mx-auto">
        <div className="flex flex-col items-center">
          <h1 className="font-bold text-3xl text-[#29363D]">Hubungi Kami</h1>
          <div className="flex justify-center items-center w-[100px] h-[3px] bg-[#00BDB6] mt-5 mb-8"></div>
          <p className="font-medium text-lg text-[#627884] text-center">
            Ada pertanyaan atau ingin berkonsultasi? Tim ahli kami siap membantu
            Anda.
          </p>

          <div className="flex flex-col lg:flex-row gap-16 items-center justify-center max-w-[1200px]">
            <div className="mt-[50px] max-w-[500px]">
              <h1 className="font-bold text-2xl text-[#29363D] mb-5">
                Mari Terhubung
              </h1>
              <p className="font-medium text-[16px] text-[#627884]">
                Tim Langkah Sehat berkomitmen dalam memberikan informasi dan
                dukungan terbaik untuk kesehatan anak-anak Indonesia. Jangan
                ragu untuk menghubungi kami.
              </p>

              <div className="mt-[37px]">
                <div className="flex gap-4">
                  <img src={Mail} alt="email" />
                  <div className="">
                    <h3 className="font-semibold text-[16px] text-[#29363D]">
                      Email
                    </h3>
                    <p>info@langkahsehat.id</p>
                  </div>
                </div>
                <div className="mt-6.5 flex gap-4">
                  <img src={Telp} alt="telp" />
                  <div className="">
                    <h3 className="font-semibold text-[16px] text-[#29363D]">
                      Telepon
                    </h3>
                    <p>‪+62 812 3456 7890‬</p>
                  </div>
                </div>
                <div className="mt-6.5 flex gap-4">
                  <img src={Location} alt="alamat" />
                  <div className="">
                    <h3 className="font-semibold text-[16px] text-[#29363D]">
                      Alamat
                    </h3>
                    <p>Jl. Kesehatan No. 123 Jakarta Pusat, DKI Jakarta</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="">
              <div className="bg-white shadow rounded-xl py-6.5 px-6 lg:px-8 lg:py-[30px] mt-14 flex flex-col gap-[27px]">
                <h1 className="font-bold text-xl text-[#29363D]">
                  Kirim Pesan
                </h1>
                <div className="flex gap-4 w-full">
                  <div className="nama">
                    <h1 className="font-semibold text-sm text-[#29363D]">
                      Nama Lengkap
                    </h1>
                    <input
                      className="bg-[#F0FEFF] py-3 px-3 w-full rounded-lg mt-2"
                      type="text"
                      placeholder="Masukkan nama"
                    />
                  </div>
                  <div className="Email">
                    <h1 className="font-semibold text-sm text-[#29363D]">
                      Email
                    </h1>
                    <input
                      className="bg-[#F0FEFF] py-3 px-3 w-full rounded-lg mt-2"
                      type="email"
                      placeholder="email@mail.com"
                    />
                  </div>
                </div>

                <div className="Subjek">
                  <h1 className="font-semibold text-sm text-[#29363D]">
                    Subjek
                  </h1>
                  <input
                    className="bg-[#F0FEFF] py-3 px-3 w-full rounded-lg mt-2"
                    type="text"
                    placeholder="Topik pesan (opsional)"
                  />
                </div>
                <div className="pesan">
                  <h1 className="font-semibold text-sm text-[#29363D]">
                    Pesan
                  </h1>
                  <textarea
                    className="bg-[#F0FEFF] h-50 py-2 px-3 w-full rounded-lg mt-2"
                    type="text"
                    placeholder="Tulis pesan, pertanyaan, atau keluhan anda disini ..."
                  />
                </div>
                <div className="bg-primary rounded-lg font-montserrat text-white flex items-center justify-center py-3">
                  <img src={Send} />
                  <button type="button">Kirim Pesan</button>
                </div>
                <div className="akhir">
                  <p className="font-medium text-sm text-[#627884] text-center">
                    Dengan mengirim pesan, anda menyetujui bahwa data akan
                    digunakan untuk memberikan respons yang tepat sesuai
                    pertanyaan Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default kontak;
