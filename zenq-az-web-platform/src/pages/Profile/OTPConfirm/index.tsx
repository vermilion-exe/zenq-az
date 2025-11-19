import React, {useState, useEffect} from 'react'

import GoBackHeader from '../../../components/goback-header';
import Banner from '../../../components/banner';
import OTPCard from './OTPcard';

const OTPConfirm:React.FC = () => {

    const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);

    const handleResize = () => {
        setIsSmallScreen(window.innerWidth < 1024); // Tailwind lg breakpoint is 1024px
    };

    useEffect(() => {
        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);



  return (
    <>
        {isSmallScreen ? (
          <GoBackHeader pageHeader='Sign Up' displayBtn={false} btnTxt=''/>
        ) : (
          <Banner />
        )}
        <OTPCard/>
    </>
  )
}

export default OTPConfirm;