import React, { useState } from 'react';
import AdvertSortBtn from './AdvertSortBtn';

const AdvertSortBox: React.FC = () => {
  // State to store the currently selected button
  const [selectedBtn, setSelectedBtn] = useState('All');

  // Click handler to set the selected button
  const handleClick = (btnTxt: string) => {
    setSelectedBtn(btnTxt);
  };

  return (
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
  );
};

export default AdvertSortBox;
