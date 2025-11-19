import React from 'react'
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer:React.FC = () => {
  
    const {t} = useTranslation();


    return (
    <div className='hidden lg:inline-block lg:w-full'>
        <div className='w-full bg-white center p-4'>
            <div className='w-[1024px] center-between'>
                <Link to="/" className="bg-transparent font-poppins font-semibold text-primary text-3xl">
                    ZENQ.AZ
                </Link>
                <div className='start-col gap-y-4'>
                    <button className='center gap-x-4'>
                        <i className="fa-solid fa-phone w-[32px] h-[32px] bg-primary rounded-full text-white center"></i>
                        (+994)10-256-43-33
                    </button>
                    <a className='center gap-x-4' target='blank' href='https://maps.google.com/maps/place//data=!4m2!3m1!1s0x40307d51b80096a9:0x100732ae5685cb17?entry=s&sa=X&ved=1t:8290&hl=ru-az&ictx=111'>
                        <i className="fa-solid fa-location-dot w-[32px] h-[32px] bg-primary rounded-full text-white center"></i>
                        {t("location")}
                    </a>
                    <button className='center gap-x-4'>
                        <i className="fa-solid fa-file w-[32px] h-[32px] bg-primary rounded-full text-white center"></i>
                        VÖEN: 1406933381
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer;