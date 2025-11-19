// Filters.tsx
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { resetFilters } from '../../store/filterSlice';
import GoBackHeader from '../../components/goback-header';
import FilterCard from '../../components/filters/filter-card';
import Button from '../../components/button';

const Filters: React.FC = () => {
  const dispatch = useDispatch();
  const selectedFilters = useSelector((state: RootState) => state.filters.selectedFilters);

  const hasSelectedFilters = Object.keys(selectedFilters).length > 0;

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <div className='flex flex-col items-center justify-between gap-y-8 mt-16'>
      <GoBackHeader 
        pageHeader='filters' 
        displayBtn={hasSelectedFilters} 
        btnTxt='Reset' 
        onClick={handleReset}
      />
      <FilterCard />
      <div className='w-[90%]'>
        <Button bgColor='primary' onClick={() => {}} btnTxt='submit' txtColor='white' />
      </div>
    </div>
  );
}

export default Filters;
