import React from 'react';
import { useDispatch } from 'react-redux';
import { setSelectedFilter } from '../../../../store/filterSlice';
import { useTranslation } from 'react-i18next';

interface FilterSectionBtnProps {
  name: string;
  category: string;
  closeCard: () => void; // Add close card function to go back after selecting
}

const FilterSectionBtn: React.FC<FilterSectionBtnProps> = ({ name, category, closeCard }) => {
  const dispatch = useDispatch();

  const handleClick = () => {
    // Dispatch the selected filter to Redux store
    dispatch(setSelectedFilter({ category, value: name }));
    // Close the card
    closeCard();
  };

  const {t} = useTranslation();

  return (
    <button onClick={handleClick} className='w-[90%] flex items-center justify-between px-2'>
      <p className="font-poppins font-light text-brand-black text-base">{t(`${name}`)}</p>
      <div className='w-[20px] h-[20px] border-[1px] border-brand-black rounded-full'></div>
    </button>
  );
};

export default FilterSectionBtn;
