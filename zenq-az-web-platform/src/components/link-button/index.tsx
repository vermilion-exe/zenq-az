import React from 'react';
import { Link } from 'react-router-dom';

interface LinkButtonProps {
  bgColor: string;
  txtColor: string;
  btnTxt: string;
  onClick: () => void;
  goTo: string;
}

const LinkButton: React.FC<LinkButtonProps> = ({ bgColor, txtColor, btnTxt, onClick, goTo }) => {
  return (
    <Link to={`/${goTo}`} onClick={onClick} className={`w-full h-button bg-${bgColor} rounded-base px-4 py-2 flex items-center justify-center`}>
      <p className={`font-poppins text-lg text-${txtColor}`}>
        {btnTxt}
      </p>
    </Link>
  );
};

export default LinkButton;
