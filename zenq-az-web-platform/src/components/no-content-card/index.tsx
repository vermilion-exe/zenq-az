import React from 'react'
import { useTranslation } from 'react-i18next';

const NoContentCard:React.FC = () => {
  
    const {t} = useTranslation();
  
    return (
        <div className='w-[300px] h-[300px] bg-white rounded-base mt-24 center-col gap-y-4 lg:w-[400px] lg:h-[400px]'>
            <div className='center'>
                <i className="fa-regular fa-heart font-light text-primary-light text-8xl lg:text-9xl"></i>
                <i className="fa-solid fa-phone absolute center text-primary-light text-3xl"></i>
            </div>
            <p className=' w-full text-center font-poppins font-bold text-brand-black text-xl lg:text-3xl'>{t('noContent')}</p>
        </div>
  )
}

export default NoContentCard;