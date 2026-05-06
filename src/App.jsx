import React, { useState } from 'react'
import { CiCirclePlus, CiTrash, CiCircleCheck } from 'react-icons/ci'

export default function App() {
  const [qiymat, setQiymat] = useState("")
  const [quti, setQuti] = useState([])

  function matn(e) {
    setQiymat(e.target.value)
  }

  function add() {
    if (qiymat.trim() === "") return
    const yangi = {
      id: Date.now(),
      text: qiymat,
      bajarildi: false
    }
    setQuti([yangi, ...quti])
    setQiymat("")
  }

  function ocher(id) {
    setQuti(quti.filter(item => item.id !== id))
  }

  function toggleBajarildi(id) {
    setQuti(quti.map(item => 
      item.id === id ? { ...item, bajarildi: !item.bajarildi } : item
    ))
  }

  return (
    // Asosiy fon: #0D0D30
    <div className='min-h-screen bg-[#0D0D30] flex justify-center items-start pt-20 px-4 font-sans text-[#8B9EB2]'>
      
      {/* Markaziy blok */}
      <div className="w-full max-w-[450px] bg-[#161640] p-8 rounded-3xl shadow-2xl border border-[#1f1f5a]">
        
        <h1 className='text-3xl font-light tracking-widest text-white mb-8 text-center uppercase'>
          Vazifalar
        </h1>

        {/* Input qismi */}
        <div className="flex flex-col gap-4 mb-10">
          <div className='relative group'>
            <input 
              className='w-full bg-[#0D0D30] p-4 pr-14 border-2 border-[#8B9EB2]/20 rounded-2xl focus:border-[#8B9EB2] focus:outline-none transition-all text-white placeholder-[#8B9EB2]/50' 
              value={qiymat} 
              onChange={matn} 
              onKeyDown={(e) => e.key === 'Enter' && add()}
              type="text" 
              placeholder='Rejangizni yozing...' 
            />
            <button 
              onClick={add} 
              className='absolute right-2 top-2 bottom-2 px-3 bg-[#8B9EB2] hover:bg-white text-[#0D0D30] rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg'
            >
              <CiCirclePlus size={30} weight="bold" />
            </button>
          </div>
        </div>

        {/* Ro'yxat qismi */}
        <ul className='flex flex-col gap-4'>
          {quti.length === 0 ? (
            <p className='text-center text-[#8B9EB2]/40 italic py-4'>Ro'yxat bo'sh...</p>
          ) : (
            quti.map((item) => (
              <li 
                key={item.id} 
                className={`group flex items-center justify-between p-4 rounded-2xl border transition-all duration-500 ${
                  item.bajarildi 
                  ? 'bg-[#0D0D30]/50 border-transparent opacity-60' 
                  : 'bg-[#1f1f5a] border-[#8B9EB2]/10 hover:border-[#8B9EB2]/40 shadow-md'
                }`}
              >
                <div className='flex items-center gap-4 overflow-hidden'>
                  <button 
                    onClick={() => toggleBajarildi(item.id)}
                    className={`transition-transform active:scale-90 ${item.bajarildi ? 'text-green-400' : 'text-[#8B9EB2] hover:text-white'}`}
                  >
                    <CiCircleCheck size={28} />
                  </button>
                  <p className={`text-lg transition-all duration-300 ${item.bajarildi ? 'line-through text-[#8B9EB2]/50' : 'text-white'}`}>
                    {item.text}
                  </p>
                </div>

                <button 
                  onClick={() => ocher(item.id)}
                  className='text-[#8B9EB2]/30 hover:text-red-400 transition-colors p-1'
                >
                  <CiTrash size={24} />
                </button>
              </li>
            ))
          )}
        </ul>

      </div>
    </div>
  )
}