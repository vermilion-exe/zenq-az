import React from 'react'
import { useTranslation } from 'react-i18next';

interface DetailSecProps {
    secTxt: string;
}

const DetailSection: React.FC<DetailSecProps> = ({secTxt}) => {
  
  const {t} = useTranslation();
  
  return (
    <div className='w-full border-b-[1px] border-brand-black p-2 flex items-center justify-between'>
        <p className="font-poppins font-light text-base text-brand-black">
            {t(`${secTxt}`)}
        </p>
        <div className="w-[20px] h-[20px] rounded-full border-[1px] border-brand-black "></div>
    </div>
  )
}

export default DetailSection;