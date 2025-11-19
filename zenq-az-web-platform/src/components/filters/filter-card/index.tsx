import React, { useState } from 'react';
import filtersdata from '../../../defaultdata/filtersdata/filtersdata.json';
import { useTranslation } from 'react-i18next';

import FilterToggle from '../filter-toggle';
import FilterSectionCard from '../filter-section/filter-section-card';

type DataType = {
  Cities: string[];
  Brands: string[];
};

const FilterCard: React.FC = () => {
  const [openCard, setOpenCard] = useState<boolean>(false);
  const [selectedData, setSelectedData] = useState<string[]>([]);
  const [currentCategory, setCurrentCategory] = useState<string>('');

  const handleCard = (key: keyof DataType) => {
    if (openCard && selectedData === filtersdata[key]) {
      setOpenCard(false);
      setSelectedData([]);
    } else {
      setOpenCard(true);
      setSelectedData(filtersdata[key]);
      setCurrentCategory(key); 
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  const headers = Object.keys(filtersdata);

  const {t} = useTranslation();

  return (
    <div className='w-full flex flex-col items-center justify-center gap-y-8'>
      <div className='w-[90%] py-4 bg-white rounded-base flex flex-col items-center justify-center gap-y-4'>
        {headers.map((key, index) => (
          <FilterToggle
            onClick={() => handleCard(key as keyof DataType)}
            key={`filter-${index}`}
            btnTitle={t(`${key}`)}
            category={key}
          />
        ))}
      </div>
      {openCard && <FilterSectionCard closeCard={() => setOpenCard(false)} data={selectedData} category={currentCategory} />}
    </div>
  );
};

export default FilterCard;
