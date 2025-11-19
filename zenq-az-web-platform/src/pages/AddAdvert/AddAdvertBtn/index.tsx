import React from 'react'
import { useTranslation } from 'react-i18next';

const AddAdvertBtn: React.FC = () => {
 
  const {t} = useTranslation();
 
 
  return (
    <div className='w-full flex items-center justify-center mt-8'>
        <button className="w-[90%] h-[50px] bg-primary rounded-base flex items-center justify-center font-poppins font-regular text-base text-primary-bg">
            {t("submit")}
        </button>
    </div>
  )
}

export default AddAdvertBtn;