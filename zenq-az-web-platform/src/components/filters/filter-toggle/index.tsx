import React from 'react'
import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { useTranslation } from 'react-i18next';

interface FilterToggleProps {
    btnTitle: string;
    category: string;
    onClick: () => void;
}

const FilterToggle: React.FC<FilterToggleProps> = ({btnTitle, category, onClick}) => {

  const selectedValue = useSelector((state: RootState) => state.filters.selectedFilters[category])

  const {t} = useTranslation();

  return (
    <button onClick={onClick} className='w-[90%] flex items-center justify-between px-2'>
        <p className="font-poppins font-light text-brand-black text-base">{t(`${selectedValue}`) || btnTitle}</p>
        <i className="fa-solid fa-chevron-right"></i>
    </button>
  )
}

export default FilterToggle;
