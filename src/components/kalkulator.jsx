import { useState } from 'react'
import BlueLove from '../assets/BlueLove.svg'
import kalkulator from '../assets/kalkulator.svg'
import warning from '../assets/warning.svg'

const Kalkulator = () => {
  const [formData, setFormData] = useState({
    nama: '',
    usia: '',
    unitUsia: 'bulan',
    jenisKelamin: '',
    beratBadan: '',
    tinggiBadan: '',
  })

  const [result, setResult] = useState(null)

  const calculateStatus = () => {
    const usia = parseFloat(formData.usia) || 0
    const berat = parseFloat(formData.beratBadan) || 0
    const tinggi = parseFloat(formData.tinggiBadan) || 0

    // Validasi input
    if (!usia || !berat || !tinggi) {
      alert('Harap isi semua data dengan benar!')
      return
    }

    // Konversi usia ke bulan jika user pilih tahun
    const usiaDalamBulan = formData.unitUsia === 'tahun' ? usia * 12 : usia

    // Perhitungan BMI sederhana
    const bmi = (berat / (tinggi / 100) ** 2).toFixed(2)

    let weightStatus = ''
    let heightStatus = ''
    let overallStatus = ''
    let recommendations = []

    if (bmi < 14) {
      weightStatus = 'Berat kurang'
      recommendations.push('Tingkatkan asupan nutrisi kaya protein & energi.')
    } else if (bmi >= 14 && bmi <= 17) {
      weightStatus = 'Normal'
      recommendations.push('Pertahankan pola makan sehat & seimbang.')
    } else {
      weightStatus = 'Berlebih'
      recommendations.push('Kurangi makanan tinggi gula & lemak jenuh.')
    }

    if (tinggi / usiaDalamBulan < 0.7) {
      heightStatus = 'Pendek (risiko stunting)'
      recommendations.push('Konsultasikan pertumbuhan anak ke posyandu/dokter.')
    } else {
      heightStatus = 'Normal'
    }

    overallStatus =
      weightStatus === 'Normal' && heightStatus === 'Normal' ? 'Sehat' : 'Perlu perhatian khusus'

    setResult({
      bmi,
      weightStatus,
      heightStatus,
      overallStatus,
      recommendations,
    })
  }

  return (
    <section id='kalkulator' className="bg-primary/10 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-subHead">
            Kalkulator Status Gizi
          </h2>
          <div className="border-2 border-primary w-20 sm:w-24 mx-auto my-3" />
          <p className="text-[#627884] text-sm sm:text-base lg:text-lg max-w-xl mx-auto">
            Hitung dan pantau status gizi anak Anda untuk deteksi dini risiko stunting.
          </p>
        </div>

        {/* Grid Form & Result */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {/* Form Input */}
          <div className="bg-white shadow-2xl rounded-md px-6 py-6">
            <p className="flex text-xl sm:text-2xl font-bold mb-6 items-center gap-2 text-[#29363D]">
              <img src={BlueLove} className="w-6 h-6 sm:w-7 sm:h-7" alt="icon" /> Data Anak
            </p>

            {/* Nama Anak */}
            <label className="font-medium text-sm sm:text-base">Nama Anak:</label>
            <input
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              placeholder="Masukkan Nama anak"
              className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4"
            />

            {/* Usia & Unit */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="font-medium text-sm sm:text-base">Usia:</label>
                <input
                  type="number"
                  value={formData.usia}
                  onChange={(e) => setFormData({ ...formData, usia: e.target.value })}
                  className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2"
                />
              </div>
              <div>
                <label className="font-medium text-sm sm:text-base">Unit:</label>
                <select
                  value={formData.unitUsia}
                  onChange={(e) => setFormData({ ...formData, unitUsia: e.target.value })}
                  className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2"
                >
                  <option value="bulan">Bulan</option>
                  <option value="tahun">Tahun</option>
                </select>
              </div>
            </div>

            {/* Jenis Kelamin */}
            <label className="font-medium text-sm sm:text-base">Jenis Kelamin:</label>
            <select
              value={formData.jenisKelamin}
              onChange={(e) => setFormData({ ...formData, jenisKelamin: e.target.value })}
              className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4"
            >
              <option value="">Pilih</option>
              <option value="laki-laki">Laki-laki</option>
              <option value="perempuan">Perempuan</option>
            </select>

            {/* Berat Badan */}
            <label className="font-medium text-sm sm:text-base">Berat Badan (kg):</label>
            <input
              type="number"
              value={formData.beratBadan}
              onChange={(e) => setFormData({ ...formData, beratBadan: e.target.value })}
              className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4"
            />

            {/* Tinggi Badan */}
            <label className="font-medium text-sm sm:text-base">Tinggi Badan (cm):</label>
            <input
              type="number"
              value={formData.tinggiBadan}
              onChange={(e) => setFormData({ ...formData, tinggiBadan: e.target.value })}
              className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-6"
            />

            {/* Button */}
            <button
              onClick={calculateStatus}
              className="flex justify-center gap-2 bg-primary text-white font-semibold w-full px-6 py-2 rounded-md shadow-md hover:bg-primary/80 transition text-sm sm:text-base"
            >
              <img src={kalkulator} className="w-5 h-5 sm:w-6 sm:h-6" alt="kalkulator" />
              Hitung Status Gizi
            </button>
          </div>

          {/* Hasil */}
          {result && (
            <div className="bg-white shadow-2xl rounded-md px-6 py-6 overflow-x-auto">
              <h3 className="flex gap-2 text-xl sm:text-2xl font-bold mb-4 text-[#29363D]">
                <img src={warning} alt="warning" className="w-6 h-6 sm:w-7 sm:h-7" />
                Hasil Penilaian
              </h3>

              <div className="space-y-2 text-gray-700">
                <p className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4">
                  <span className="font-light">Status Tinggi Badan:</span> <br />
                  {result.heightStatus}
                </p>
                <p className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4">
                  <span className="font-light">Status Berat Badan:</span> <br />
                  {result.weightStatus}
                </p>
                <p className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4">
                  <span className="font-light">BMI:</span> <br /> {result.bmi}
                </p>
                <p className="bg-primary/10 rounded-md w-full shadow-md text-sm sm:text-base p-2 mb-4">
                  <span className="font-light">Status Keseluruhan:</span> <br />
                  {result.overallStatus}
                </p>
              </div>

              <h4 className="mt-6 font-semibold text-base sm:text-lg">Rekomendasi:</h4>
              <ul className="list-disc pl-5 text-gray-600 text-sm sm:text-base">
                {result.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>

              <p className="mt-4 bg-[#FEFCE8] p-2 text-xs sm:text-sm text-[#627884]">
                <span className="font-semibold">Catatan:</span> Hasil ini hanya untuk screening
                awal. Konsultasikan dengan dokter untuk evaluasi lebih lanjut.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Kalkulator
