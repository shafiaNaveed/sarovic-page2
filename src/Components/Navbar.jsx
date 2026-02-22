import React from 'react'
import logo from '/src/assets/imgs/logo.png'

function Navbar() {
  return (
    <>
    <div className='flex p-[2vw] w-[100%] h-[23vw] justify-between'>
      <div className='w-[25vw] h-[7vw]'>
        <img className='w-[25vw] h-[7vw]' src={logo} alt="" />
      </div>
      <div className='w-[32vw] font-sans font-[500] text-[1.6vw] h-[20vw] gap-[1px] tracking-[0%] flex flex-col items-end'>
        <h1 className='font-[800]'>SDJ Šarović d.o.o.</h1>
        <h2>Bohinjska bb, 81000 Podgorica</h2>
        <h2>Tel: +382 67 88 55 33</h2>
        <h2>Mail: info@sarovic.me</h2>
        <h2>www.sarovic.me</h2>
        <h2>PIB: 03252299 PDV: 30/31-20458-4</h2>
        <h2>Žiro račun: 510-107911-9</h2>
      </div>
    </div>
    <hr className='h-[0.4vw] w-[96%] ml-[1.7vw] bg-black' />
    </>
  )
}
export default Navbar