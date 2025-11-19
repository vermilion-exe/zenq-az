import React, {useState, useEffect} from 'react'
import { useTranslation } from 'react-i18next';

import GoBackHeader from '../../../components/goback-header';
import Banner from '../../../components/banner';
import LinkButton from '../../../components/link-button';
import BottomNav from '../../../components/bottom-navigation';
import { Link } from 'react-router-dom';

const SignUp: React.FC = () => {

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
    <div className='w-full h-full flex items-center justify-center'>
      {isSmallScreen ? (
        <GoBackHeader pageHeader='signUp' displayBtn={false} btnTxt=''/>
      ) : (
        <Banner />
      )}
        <div className="w-[90%] p-8 bg-white rounded-base flex flex-col items-center justify-center gap-y-8 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 lg:w-[500px]">
            <h1 className="font-poppins font-bold text-primary text-6xl ">ZENQ.AZ</h1>
            <p className="font-poppins text-brand-black text-base text-center lg:text-lg">{t("signUpForUse")}</p>
            <div className='w-full center-col gap-y-4'>
              <LinkButton bgColor='primary' goTo='registration' btnTxt={t("signUp")} txtColor='white' onClick={() => {}}/>   
              <Link to={"/login"} className='flex flex-col items-center justify-center gap-y-2'>
                <p className='font-poppins font-semibold text-lg text-brand-black'>{t('alreadyAccount')}</p>
                <p className='font-poppins font-regular text-lg text-primary'>{t('logIn')}</p>
              </Link>
            </div>
        </div>
        <BottomNav/>
    </div>
  )
}

export default SignUp;