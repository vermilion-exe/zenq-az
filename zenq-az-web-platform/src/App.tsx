import React, {useEffect} from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from './store/store';

import Banner from './components/banner';
import Body from './section/body';
import BottomNav from './components/bottom-navigation';
import Footer from './components/footer';

const App: React.FC = () => {

  const { i18n } = useTranslation();

  const selectedLang = useSelector((state: RootState) => state.language); 

   useEffect(() => {
    i18n.changeLanguage(selectedLang);
  }, [selectedLang]);

  return (
    <div className='lg:center-col'>
      <Banner />
      <div className='lg:w-[1024px] lg:h-[screen] lg:mt-20 center-col'>
        <Body />
      </div>
      <BottomNav />
      <Footer />
    </div>
  );
};

export default App;