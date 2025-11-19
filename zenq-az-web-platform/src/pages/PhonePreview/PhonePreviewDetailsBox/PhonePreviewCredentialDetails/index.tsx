import React from 'react'

interface CredentialProps {
    phonePrice: string;
    phoneName: string;
}

const PhonePreviewCredentialDetails:React.FC<CredentialProps> = ({phonePrice, phoneName}) => {
  return (
    <div className='w-full start-col gap-y-2 lg:bg-white lg:rounded-base lg:p-4'>
        <h1 className='font-poppins font-bold text-3xl text-brand-black'>{phonePrice} AZN</h1>
        <h2 className='font-poppins font-regular text-2xl text-brand-black'>{phoneName}</h2>
    </div>
  )
}

export default PhonePreviewCredentialDetails;