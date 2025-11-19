import React from 'react';
import { useTranslation } from 'react-i18next';

interface CallBtnProps {
  btnTxt: string;
  sellerName: string;
  sellerNum: string;
}

const PhonePreviewCallBtn: React.FC<CallBtnProps> = ({ btnTxt, sellerName, sellerNum }) => {
  
  const {t} = useTranslation();
  
  const handleCall = () => {
    const formattedNumber = sellerNum.startsWith('+') ? sellerNum : `+${sellerNum}`;
    window.location.href = `tel:${formattedNumber}`; // This will trigger the call
  };

  return (
    <div className='lg:w-[896px] lg:h-[100px] lg:p-4 lg:bg-white lg:rounded-base lg:center-between'>
      <div className='start-col gap-y-2'>
        <h1 className='font-poppins font-semibold text-brand-black text-xl hidden lg:inline'>{sellerName}</h1>
        <p className='font-poppins font-regular text-brand-black text-lg hidden lg:inline'>{sellerNum}</p>
      </div>
      <button
        onClick={handleCall} // Attach the handleCall function to the onClick event
        className='w-[90%] h-button bg-primary rounded-base center gap-x-4 font-poppins font-regular text-white text-lg fixed bottom-5 left-5 lg:w-[150px] lg:h-[60px] lg:static z-30 lg:z-10'
      >
        <i className="fa-solid fa-phone text-white text-lg"></i>
        {t(`${btnTxt}`)}
      </button>
    </div>
  );
};

export default PhonePreviewCallBtn;