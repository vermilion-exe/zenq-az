import React from 'react';
import { useTranslation } from 'react-i18next';

interface AdvertSortBtnProps {
  btnTxt: string;
  isSelected: boolean;
  onClick: () => void;
}

const AdvertSortBtn: React.FC<AdvertSortBtnProps> = ({ btnTxt, isSelected, onClick }) => {
  const { t } = useTranslation();

  return (
    <button
      onClick={onClick}
      className={`min-w-[100px] w-full max-w-[400px] h-[50px] px-4 py-2 rounded-base center font-popins font-regular text-[12px] lg:text-lg outline-none ${
        isSelected ? 'bg-primary text-white' : 'bg-white text-primary'
      }`}
    >
      {t(btnTxt)}
    </button>
  );
};

export default AdvertSortBtn;