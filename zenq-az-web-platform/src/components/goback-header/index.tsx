import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface GoBackHeaderProps {
  pageHeader: string;
  btnTxt: string,
  displayBtn: boolean;
  onClick?: () => void;
  onBack?: () => void;
}

const GoBackHeader: React.FC<GoBackHeaderProps> = ({ pageHeader, btnTxt, displayBtn, onClick, onBack }) => {
  const navigation = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(); 
    }
  };
  
  const handleBack = () => {
    if (onBack) {
      onBack(); 
    } else {
      navigation(-1);
    }
  };

  const {t} = useTranslation();

  return (
    <div className="w-full p-2 bg-white flex items-center justify-center fixed top-0 z-20">
      <div className="w-[90%] h-[90%] center-between">
        <button
          onClick={handleBack}
          className="w-[25%] bg-transparent p-2 center gap-x-2"
        >
          <i className=" fa-solid fa-chevron-left font-bold text-brand-gray text-icon-size"></i>
          <p className="font-poppins font-bold text-brand-gray text-sm">{t("back")}</p>
        </button>
        <h1 className="font-poppins font-regular text-[14px] text-brand-black">{t(`${pageHeader}`)}</h1>
        {displayBtn ? (
          <button onClick={handleClick} className='w-[25%] bg-transparent center font-poppins font-light text-primary test-base'>
            t({btnTxt})
          </button>
        ) : (
          <div className='w-[25%] bg-transparent p-2 center font-poppins font-light text-primary test-base'></div>
        )}
      </div>
    </div>
  );
};

export default GoBackHeader;
