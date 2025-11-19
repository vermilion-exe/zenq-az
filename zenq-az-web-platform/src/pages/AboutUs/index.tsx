import React, {useState, useEffect} from 'react';
import { useTranslation } from 'react-i18next';

import GoBackHeader from '../../components/goback-header';
import Banner from '../../components/banner';



const AboutUs:React.FC = () => {

    const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
    

     const handleResize = () => {
        setIsSmallScreen(window.innerWidth < 1024); // Tailwind lg breakpoint is 1024px
      };
    
      useEffect(() => {
        handleResize();
    
        window.addEventListener('resize', handleResize);
    
        return () => window.removeEventListener('resize', handleResize);
      }, []);
  
  
    const {t} = useTranslation();
  
  
    return (
    <div className='w-full h-screen bg-primary-shadow '>
        {isSmallScreen ? (
            <GoBackHeader pageHeader='aboutUs' btnTxt='' displayBtn={false}/>
        ) : (
            <Banner />
        )}
        <div className='w-[90%] p-4 bg-white rounded-base center-col gap-y-4 center-absolute lg:w-[500px]'>
            <h1 className='font-poppins font-bold text-3xl text-primary'>{t("aboutUs")}</h1>
            <p className='font-poppins font-regular text-xl text-brand-black text-center'>{t("aboutUsText")}</p>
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
  )
}

export default AboutUs;