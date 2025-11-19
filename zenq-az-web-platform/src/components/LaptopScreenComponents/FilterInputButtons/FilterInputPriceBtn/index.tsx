import React from 'react'
import { useTranslation } from 'react-i18next'

interface FilterPriceBtnProps {

}

const FilterPriceBtn:React.FC<FilterPriceBtnProps> = ({}) => {
  
  const {t} = useTranslation();
  
  
  return (
    <div className='w-full h-[60px] bg-white rounded-base center-between p-4'>
        <p className='font-poppins font-regular text-base text-brand-black'>{t("price")}</p>
        <input type="number" className='w-[50px] outline-none border-b-[1px] border-brand-black' placeholder='min' />
        <input type="number" className='w-[50px] outline-none border-b-[1px] border-brand-black' placeholder='max'/>
    </div>
  )
}

export default FilterPriceBtn;