import React from 'react'

const quiz = () => {
  return (
    <section id="quiz" className="bg-primary/10 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-subHead">
          Quiz Edukasi Stunting
        </h2>
        <div className="border-2 border-primary w-20 sm:w-24 mx-auto my-3" />
        <p className="text-[#627884] text-sm sm:text-base lg:text-lg max-w-xl mx-auto">
          Uji pemahaman Anda tentang stunting dan cara pencegahannya.
        </p>
      </div>  

      <div className='bg-white shadow-2xl rounded-md px-5 py-5 mx-[297px]'>
        <h2 className='text-xl font-bold text-subHead mb-2'>Pertanyaan 1 dari 5</h2>
        <div className="border-8 border-primary/10 rounded-md mx-5" />
          <h2 className='text-lg font-semibold mt-3 pb-10'>Apa yang dimaksud dengan stunting?</h2>
        <div className='border border-black/10 rounded-md p-4 m-5'>
          <input type="radio" />Anak yang tidak bisa berjalan
        </div>
        <div className='border border-black/10 rounded-md p-4 m-5'>
          <input type="radio" />Anak yang tidak bisa berjalan
        </div>
        <div className='border border-black/10 rounded-md p-4 m-5'>
          <input type="radio" />Anak yang tidak bisa berjalan
        </div>
        <div className='border border-black/10 rounded-md p-4 m-5'>
          <input type="radio" />Anak yang tidak bisa berjalan
        </div>

        <div className='flex justify-between mx-10'> 
          <div className='font-light'>Pilih Salah satu jawaban di atas</div>
          <button className='bg-primary rounded-2xl px-4 py-2 text-white'>Selanjutnya</button>
        </div>
      </div>
    </section>
  )
}

export default quiz
