import React, {useState, useEffect} from 'react'

import GoBackHeader from '../../components/goback-header'
import Banner from '../../components/banner'

const ShopsServices:React.FC = () => {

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
    <div className='center-col lg:mt-20'>
        {isSmallScreen ? (
            <GoBackHeader pageHeader='shopsServices' displayBtn={false} btnTxt=''/>
        ) : (
            <Banner />
        )}
    </div>
  )
}

export default ShopsServices;