import React from 'react';
import OTPCodeInput from './OTPCodeInput';

const OTPCard: React.FC = () => {


  return (
    <div className='w-[90%] start-col gap-y-4 rounded-base bg-white absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 p-8 lg:w-[500px]'>
      <p className='font-poppins font-semibold text-2xl text-brand-black lg:text-4xl'>Enter the 6-digit code</p>
      <OTPCodeInput />
    </div>
  );
};

export default OTPCard;
