import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';

import Banner from '../../components/banner';
import GoBackHeader from '../../components/goback-header';
import BottomNav from '../../components/bottom-navigation';
import LogoutCard from './LogourCard';
import { useTranslation } from 'react-i18next';

const SettingsPage:React.FC = () => {

    const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
    const [openCard, setopenCard] = useState(false)
    const [openAboutUsCard, setOpenAboutUsCard] = useState(false)

    
    const handleResize = () => {
        setIsSmallScreen(window.innerWidth < 1024); 
    };

    useEffect(() => {
        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleLogoutCard = () => {
        setopenCard(!openCard);
    }

    const handleAboutUsCard = () => {
        setOpenAboutUsCard(!openAboutUsCard);
    }

    const {t} = useTranslation();
    
  return (
    <div>
        {isSmallScreen ? (
            <GoBackHeader pageHeader='Settings' displayBtn={false} btnTxt=''/>
        ) : (
            <Banner />
        )}
        <div className='w-full center mt-24 lg:mt-44'>
            <div className='w-[90%] p-4 bg-white rounded-base start-col gap-y-4 lg:w-[1024px]'>
                <button onClick={handleLogoutCard} className='w-full p-2 center-between'>
                    <p className="font-poppins font-regular text-lg text-brand-black">{t("logOut")}</p>
                    <i className='fa-solid fa-chevron-right text-base text-brand-black'></i>
                </button>
                {openCard && <LogoutCard onClick={handleLogoutCard}/>}
                <Link to={"/aboutUs"} onClick={handleAboutUsCard} className='w-full p-2 center-between'>
                    <p className="font-poppins font-regular text-lg text-brand-black">{t("aboutUs")}</p>
                    <i className='fa-solid fa-chevron-right text-base text-brand-black'></i>
                </Link>
                <Link to={'/termsConditionsCard'}  className='w-full p-2 center-between'>
                    <p className="font-poppins font-regular text-lg text-brand-black">{t("termsConditions")}</p>
                    <i className='fa-solid fa-chevron-right text-base text-brand-black'></i>
                </Link>
            </div>
        </div>
        <BottomNav/>
    </div>
  )
}

export default SettingsPage;