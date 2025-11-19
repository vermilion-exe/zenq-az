import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface ButtonProps {
    btnTxt: string;
    btnCount: string | number | null ;
    btnImg: string;
    goTo: string;
    topPx: string;
    sendTo: any;
}

const CategoryButton: React.FC<ButtonProps> = ({ btnTxt, btnCount, btnImg, goTo, topPx, sendTo }) => {
  
  const {t} = useTranslation();
  
  return (
    <Link state={sendTo}  to={`/${goTo}`} className='w-full h-catbtn bg-white px-2 y rounded-[12px] flex items-center justify-between gap-x-4 overflow-hidden shadow-sm relative'>
        <div className='flex items-center justify-center gap-x-4 '>
            {btnCount === undefined ?
              <p className="w-[70px] font-poppins text-[10px] text-brand-black">
                {t(`${btnTxt}`)}   
              </p>
              :
              <div className='start-col'>
                <p className="w-[70px] font-poppins text-[10px] text-brand-black">
                  {t(`${btnTxt}`)}   
                </p>
                <p className="w-[70px] font-poppins text-[10px] text-brand-black">
                  {t(`${btnCount}`)}   
                </p>
              </div>
            }
          <img src={btnImg} alt="Catergory button image" className={`w-[40px] rotate-[15deg] absolute top-${topPx} right-0`}/>
        </div>
    </Link>
  );
}

export default CategoryButton;
