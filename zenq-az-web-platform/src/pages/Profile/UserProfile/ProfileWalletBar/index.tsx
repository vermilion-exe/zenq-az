import React from 'react'

const WalletBar:React.FC = () => {
  return (
    <div className='w-[90%] p-4 bg-white rounded-base center-between'>
        <div className='start-col gap-y-2'>
            <h1 className='font-poppins font-regulart text-brand-gray text-md'>Balance</h1>
            <p className='font-poppins font-semibold text-brand-black text-3xl'>0,00AZN</p>
        </div>
        <button className='px-8 py-2 bg-primary center rounded-base font-poppins font-regular text-white text-lg'>Top up</button>
    </div>
  )
}

export default WalletBar;