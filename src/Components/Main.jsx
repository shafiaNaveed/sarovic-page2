import React from 'react'

function Main() {
  return (
    <>
    <div className='w-[100%] gap-[9vw] mt-[2vw] flex h-[23vw] p-[2vw]'>
        <div className='w-[25vw] font-sans font-[500] text-[1.5vw] h-[16vw] gap-[1px] tracking-[0%] flex flex-col items-start'>
            <h1 className='font-[800]'>Company d.o.o</h1>
            <h1>Adress, 81000 Podgorica</h1>
            <h1>Adress, 81000 PodgoricaTel: +382 11 222 333</h1>
            <h1>Mail: mail@mail.me</h1>
            <h1>PIB: 11111111</h1>
            <h1>PDV: 111111111</h1>
        </div>
        <div className='flex flex-col w-[27vw] mt-[2vw] gap-[5vw]'>
            <div className='flex flex-col font-sans text-[1.3vw] font-normal'>
               <h1>Offer number: <span className='ml-[1vw] font-bold'>25-0001</span></h1>
               <h1>Date: <span className='ml-[6vw] font-bold'>8.11.2025</span></h1>
            </div>
            <div className='flex flex-col font-sans font-[600] text-[1.7vw]  w-[23vw]'>
                <h1 className='w-[10vw]'>Dear Sir,</h1>
                <p className='w-[62vw]'>in accordance with your request, I am submitting an offer for the production of aluminum windows.</p>
            </div>
        </div>
        <div className='flex flex-col h-[4vw] ml-[5vw] font-sans text-[1.3vw] font-normal'>
            <h1>Created by: <span className='ml-[2vw] font-bold'>Darko Šarović</span></h1>
            <h1>Offer valid thru: <span className='ml-[1vw] font-bold'>20.11.2025</span></h1>
        </div>
    </div>
    <hr className='h-[0.4vw] w-[96%] ml-[1.7vw] bg-black' />
    </>
  )
}

export default Main