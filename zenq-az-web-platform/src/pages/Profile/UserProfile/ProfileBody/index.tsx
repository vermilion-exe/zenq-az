import React, {useState} from 'react';
import { useTranslation } from 'react-i18next';

import AdvertSortBtn from './ProfileAdvertSortBox/AdvertSortBtn';
import BottomNav from '../../../../components/bottom-navigation';

const ProfileBody:React.FC = () => {

  const [selectedBtn, setSelectedBtn] = useState('All');

  const hasContent = false;
  const { t } = useTranslation();

  const handleClick = (btnTxt: string) => {
    setSelectedBtn(btnTxt);
  };
  
  return (
    <div className='w-[90%] center-col gap-y-8'>
        <div className='w-full center-start gap-x-4 overflow-scroll no-scrollbar'>
          <AdvertSortBtn
            btnTxt='All'
            isSelected={selectedBtn === 'All'}
            onClick={() => handleClick('All')}
          />
          <AdvertSortBtn
            btnTxt='Active'
            isSelected={selectedBtn === 'Active'}
            onClick={() => handleClick('Active')}
          />
          <AdvertSortBtn
            btnTxt='Pending'
            isSelected={selectedBtn === 'Pending'}
            onClick={() => handleClick('Pending')}
          />
          <AdvertSortBtn
            btnTxt='Expired'
            isSelected={selectedBtn === 'Expired'}
            onClick={() => handleClick('Expired')}
          />
          <AdvertSortBtn
            btnTxt='Rejected'
            isSelected={selectedBtn === 'Rejected'}
            onClick={() => handleClick('Rejected')}
          />
        </div>
        <>
          {hasContent ? (
            <div className="w-full grid grid-cols-2 justify-items-center gap-4 md:grid-cols-3 lg:grid-cols-4">
              
            </div>
          ) : (
            <div className="w-full h-[500px] center">
              <div className="w-[300px] h-[300px] bg-white rounded-base center-col gap-y-4 lg:w-[400px] lg:h-[400px]">
                <i className="fa-solid fa-square-xmark text-primary-light text-8xl lg:text-9xl"></i>
                <p className="font-poppins font-bold text-brand-black text-xl lg:text-3xl">{t('noContent')}</p>
              </div>
            </div>
          )}
        </>
        <BottomNav/>
    </div>
  )
}

export default ProfileBody;