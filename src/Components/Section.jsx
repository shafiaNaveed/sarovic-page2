import React from 'react'
import img from '/src/assets/imgs/img1.jpg'

function Section() {
  return (
    <>
    <div className='w-[100%] flex flex-row h-[5vw] mt-[2vw] pl-[2vw] pr-[2vw]'>
        <div className='w-[58vw] text-[1.6vw] font-sans font-[600] h-[3vw] items-center justify-between flex'>
            <h1>ID</h1>
            <h1>Product</h1>
            <h1>Quality</h1>
        </div>
        <div className='w-[33vw] ml-[3vw] text-[1.6vw] font-sans font-[600] h-[3vw] items-center justify-between flex'>
            <h1 className='w-[10vw] tracking-[0%] leading-[1.5vw] mt-[1vw]'>Unit of account</h1>
            <h1 className='w-[8vw] tracking-[0%] leading-[1.5vw] mt-[1vw]'>Price per piece</h1>
            <h1>Price</h1>
        </div>
    </div>
    <hr className='h-[0.2vw] w-[96%] ml-[1.7vw] bg-gray-600' />
    <div className='w-[100%] mt-[2vw] flex flex-row h-[20vw] pl-[2vw] pr-[2vw]'>
        <div className='w-[43vw] gap-[1.3vw] h-[20vw] flex'>
           <h1 className='text-[1.6vw] font-[500]'>12345</h1>
           <img className='h-[18vw] mt-[1vw]' src={img} alt="" />
           <div className='flex flex-col gap-[2vw]'>
            <h1 className='text-[1.3vw] font-[600] w-[16vw] h-[12vw]'>Type: Double window System:<span className='font-[700]'>Kommerling 76md</span> Dimension: 100x100cm Opening system:Siegenia Glass: Solar 4+16+4 FloatColor: Golden oak</h1>
           <h1 className='text-[1.3vw] font-[600] w-[12vw] h-[6vw]'><span className='font-[700] w-[8vw]'>Aditional products:</span><br/>Roler shuter Mosquito net</h1>
           </div>
        </div>
        <div className='w-[33vw] ml-[11vw] gap-[8vw] text-[1.5vw] mt-[1vw] font-sans tracking-[0%] leading-[1.5vw] font-[400] h-[3vw] flex'>
            <h1>1</h1>
            <h1>Pcs</h1>
            <h1 className='ml-[4vw]'>100,00</h1>
            <h1 className=''>100,00</h1>
        </div>
    </div>
    <hr className='h-[0.2vw] w-[96%] mt-[3vw] ml-[1.7vw] bg-gray-600' />
    <div className='w-[100%] flex flex-row h-[20vw] mt-[4vw] pl-[2vw] pr-[2vw]'>
        <div className='w-[43vw] gap-[1.3vw] h-[20vw] flex'>
           <h1 className='text-[1.6vw] font-[500]'>12345</h1>
           <img className='h-[18vw] mt-[1vw]' src={img} alt="" />
           <div className='flex flex-col gap-[2vw]'>
            <h1 className='text-[1.3vw] font-[600] w-[16vw] h-[12vw]'>Type: Double window System:<span className='font-[700]'>Kommerling 76md</span> Dimension: 100x100cm Opening system:Siegenia Glass: Solar 4+16+4 FloatColor: Golden oak</h1>
           <h1 className='text-[1.3vw] font-[600] w-[12vw] h-[6vw]'><span className='font-[700] w-[8vw]'>Aditional products:</span><br/>Roler shuter Mosquito net</h1>
           </div>
        </div>
        <div className='w-[33vw] ml-[11vw] gap-[8vw] text-[1.5vw] mt-[1vw] font-sans tracking-[0%] leading-[1.5vw] font-[400] h-[3vw] flex'>
            <h1>1</h1>
            <h1>Pcs</h1>
            <h1 className='ml-[4vw]'>100,00</h1>
            <h1 className=''>100,00</h1>
        </div>
    </div>
    <hr className='h-[0.2vw] w-[96%] ml-[1.7vw] mt-[4vw] bg-gray-600' />
    <div className='flex p-[2vw] mt-[3vw] gap-[3vw] justify-between w-[100%] h-[40vw]'>
        <div className='flex w-[32vw] h-[6vw] flex-col gap-[1vw] text-[1.4vw] font-[500]'>
            <h1>DELIVERY TIME: <span>30 days from advance payment</span></h1>
            <h1>NOTE: <span>Manual entry text / optionaly</span></h1>
        </div>
        <div className='flex flex-roww-[40vw] text-[1.3vw] gap-[1vw] h-[30vw]'>
            <div className='flex flex-col  font-[500] gap-[2.5vw] w-[20vw]'>
                <h1>SUBTOTAL (excl. VAT)</h1>
                <h1>DISCOUNT (10%)</h1>
                <h1>TOTAL (excl. VAT)</h1>
                <h1>VAT (21%)</h1>
                <h1 className='font-[700]'>GRAND TOTAL</h1>
                <h1>ADVANCE PAYMENT (50%)</h1>
                <h1>BALANCE UPON DELIVERY</h1>
            </div>
            <div className='flex flex-col pl-[1vw] w-[12vw] font-[500] gap-[2.5vw]'>
                <h1>€ 200.00</h1>
                <h1>€ 20.00</h1>
                <h1>€ 180.00</h1>
                <h1>€ 37.80</h1>
                <h1 className='font-[700]'>€ 217.80</h1>
                <h1>€ 108.90</h1>
                <h1>€ 108.90</h1>
        </div>
        </div>
    </div>
    </>
  )
}

export default Section