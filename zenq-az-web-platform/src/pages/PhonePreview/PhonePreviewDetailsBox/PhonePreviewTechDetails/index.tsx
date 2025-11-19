import React from 'react'

import TechDetailSection from './TechDetailSection';

interface PhonePreviewTechProps {
  brand: string;
  model: string;
  condition: string;
  specs: string;
  city: string;
  published: string;
}

const PhonePreviewTechDetails:React.FC<PhonePreviewTechProps> = ({brand, model, condition, specs, city}) => {
  return (
    <div className='w-full p-4 bg-white rounded-base start-col gap-y-2 lg:rounded-t-0'>
        <TechDetailSection isButton={false} sectionHeader='Brand' sectionInfo={brand}/>
        <TechDetailSection isButton={false} sectionHeader='Model' sectionInfo={model}/>
        <TechDetailSection isButton={false} sectionHeader='Storage / Memory' sectionInfo={specs}/>
        <TechDetailSection isButton={false} sectionHeader='Usage' sectionInfo={condition}/>
        <TechDetailSection isButton={false} sectionHeader='City' sectionInfo={city}/>
    </div>
  )
}

export default PhonePreviewTechDetails;