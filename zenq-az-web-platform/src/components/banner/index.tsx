import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setLanguage } from '../../store/languageSlice';
import { RootState } from '../../store/store';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Banner: React.FC = () => {
  const [showLangCard, setShowLangCard] = useState(false);
  const location = useLocation();
  const selectedLang = useSelector((state: RootState) => state.language); 
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  
  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };
  
  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const handleLangCard = () => {
    setShowLangCard(!showLangCard);
  };

  const handleLangChange = (lang: string) => {
    i18n.changeLanguage(lang); 
    dispatch(setLanguage(lang)); 
    setShowLangCard(false);
  };


  const token = localStorage.getItem("access_token");

  return (
    <div className="w-full px-8 py-3 bg-white rounded-b-base center fixed top-0 z-20 sm:px-12 lg:px-0">
      <div className="w-full center-col lg:w-[1024px] lg:px-14">
        <span className="w-full center-between gap-x-16">
          <Link
            to="/"
            className="bg-transparent font-poppins font-semibold text-primary text-xl"
          >
            ZENQ.AZ
          </Link>
          <div className="flex space-x-4 center relative">
            { !isSmallScreen && 
            <Link
              to={!token ? '/signup' : '/addAdvert' }
              className="w-8 h-8 bg-primary rounded-full flex items-center justify-center lg:w-auto lg:h-auto lg:px-4 lg:py-2 lg:rounded-base"
            >
              <p className="font-poppins font-regular text-md text-white mr-2 hidden lg:inline">
                {t('newAdvert')}
              </p>
              <i className="fa-solid fa-plus text-white text-lg"></i>
            </Link>}
            <div className="relative">
              <button
                onClick={handleLangCard}
                className="font-poppins font-medium text-brand-black"
              >
                {selectedLang ? selectedLang.toUpperCase() : <i className="fa-solid fa-globe"></i>}
              </button>
              {showLangCard && (
                <div className="absolute bg-white border rounded shadow-md top-10 right-0 p-2 z-30">
                  <button
                    onClick={() => handleLangChange('az')}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Az
                  </button>
                  <button
                    onClick={() => handleLangChange('en')}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    En
                  </button>
                  <button
                    onClick={() => handleLangChange('ru')}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    Ru
                  </button>
                </div>
              )}
            </div>
           {!isSmallScreen && 
            <Link
                to={!token ? '/signup' : "/userProfile" }
                className="w-[32px] h-[32px] rounded-full bg-primary center lg:w-auto lg:h-auto lg:rounded-0 lg:bg-transparent lg:p-4 lg:center-between lg:gap-x-2"
              >
                <i className="fa-solid fa-user text-white text-lg lg:text-primary lg:text-xl"></i>
                {!token && 
                  <p className="font-poppins font-regular text-brand-black text-lg hidden lg:inline">
                    {t('signUp')}
                  </p>
                }
              </Link>
            }
          </div>
        </span>
        <div className="lg:w-full hidden gap-x-8 lg:center-between lg:px-4 lg:py-2">
          <Link
            to={'/'}
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
          >
            {t('phones')}
          </Link>
          <Link
            to={'/tablets'}
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/tablets') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
          >
            {t('tablets')}
          </Link>
          <Link
            to={'/laptops'}
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/laptops') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
          >
            {t('laptops')}
          </Link>
          <Link
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/simCards') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
            to={'/simCards'}
          >
            {t('simCards')}
          </Link>
          <Link
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/accessories') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
            to={'/accessories'}
          >
            {t('accessories')}
          </Link>
          <Link
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/shopsServices') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
            to={'/shopsServices'}
          >
            {t('shopsServices')}
          </Link>
          <Link
            className={`font-poppins font-regular text-[14px] text-brand-black px-2 py-1 ${
              isActive('/likedPage') ? 'border-b-[1px] border-brand-black ' : ''
            }`}
            to='/likedPage'
          >
            {t('liked')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;