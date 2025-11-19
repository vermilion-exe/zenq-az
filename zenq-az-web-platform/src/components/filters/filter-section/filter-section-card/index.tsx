import React from 'react';
import FilterSectionBtn from '../filter-section-btn';
import GoBackHeader from '../../../goback-header';

interface FilterSectionProps {
  data: string[];
  category: string;
  closeCard: () => void;
}

const FilterSectionCard: React.FC<FilterSectionProps> = ({ data, category, closeCard }) => {
  
  
  
  return (
    <div className='w-full h-full bg-primary-shadow flex flex-col items-center justify-start absolute top-0 overflow-hidden'>
      <div className='w-full h-auto overflow-y-scroll'>
        <GoBackHeader pageHeader='Select Filter' onBack={closeCard} displayBtn={false} btnTxt=''/>
        <div className='w-full py-4 mb-8 bg-white rounded-base flex flex-col items-center justify-center gap-y-4 mt-16'>
          {data.map((item, index) => (
            <FilterSectionBtn key={index} name={item} category={category} closeCard={closeCard} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSectionCard;
