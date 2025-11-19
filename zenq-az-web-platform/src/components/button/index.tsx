import React from 'react';
import { useTranslation } from 'react-i18next';

interface ButtonProps {
  bgColor: string;
  btnTxt: string;
  txtColor: string;
  onClick: () => void;
}


const Button: React.FC<ButtonProps> = ({ bgColor, btnTxt, txtColor, onClick }) => {
  
  const {t} = useTranslation();

  return (
    <button onClick={onClick} className={`w-full h-button bg-${bgColor} rounded-base px-4 py-2 flex items-center justify-center`}>
      <p className={`font-poppins text-lg text-${txtColor}`}>
        {t(`${btnTxt}`)}
      </p>
    </button>
  );
};

export default Button;
