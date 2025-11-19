import React, {useState, useEffect} from 'react'

import GoBackHeader from '../../components/goback-header'
import Banner from '../../components/banner'
import LikedAdsContainer from './LikedAdsContainer'
import BottomNav from '../../components/bottom-navigation'
import Footer from '../../components/footer'

const LikedPage:React.FC = () => {

  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024); 
  };

  useEffect(() => {
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (
    <div >
        {isSmallScreen ? (
          <GoBackHeader pageHeader='Liked' displayBtn={false} btnTxt=''/>
        ) : (
          <Banner />
        )}
        <div className='lg:h-screen center-start-col mt-16 lg:mt-40'>
          <LikedAdsContainer/>
        </div>
        <BottomNav/>
        <Footer/>
    </div>
  )
}

export default LikedPage