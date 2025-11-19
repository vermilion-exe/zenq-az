import React from 'react'

import TechDetailSection from './PhonePreviewTechDetails/TechDetailSection';

interface PhonePreviewDetailProps {
  price: string;
  brand: string;
  model: string;
  condition: string;
  specs: string;
  city: string;
  published: string;
}

const PhonePreviewDetailsBox:React.FC<PhonePreviewDetailProps> = ({brand, model, condition, specs, city, }) => {
  return (
    <div className='w-full bg-primary-shadow p-8 start-col gap-y-4 lg:h-[500px] lg:p-0'>
      <div className='w-full start-col gap-y-2 lg:bg-white lg:rounded-base lg:p-4'>
        <h1 className='font-poppins font-bold text-3xl text-brand-black'>AZN</h1>
        <h2 className='font-poppins font-regular text-2xl text-brand-black'>test</h2>
      </div>
      <div className='w-full p-4 bg-white rounded-base start-col gap-y-2 lg:rounded-t-0'>
        <TechDetailSection isButton={false} sectionHeader='Brand' sectionInfo={brand}/>
        <TechDetailSection isButton={false} sectionHeader='Model' sectionInfo={model}/>
        <TechDetailSection isButton={false} sectionHeader='Storage / Memory' sectionInfo={specs}/>
        <TechDetailSection isButton={false} sectionHeader='Usage' sectionInfo={condition}/>
        <TechDetailSection isButton={false} sectionHeader='City' sectionInfo={city}/>
      </div>
    </div>
  )
}

export default PhonePreviewDetailsBox;