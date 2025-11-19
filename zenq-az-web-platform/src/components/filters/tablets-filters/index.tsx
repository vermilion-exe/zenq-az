import React, { useState } from 'react';
import tabletsdata from '../../../defaultdata/tabletsdata/tabletsdata.json';
import { useTranslation } from 'react-i18next';

import GoBackHeader from '../../goback-header';

type DataType = {
  Cities: string[];
  Brands: string[];
  Models: string[];
};

const TabletsFilters: React.FC = () => {
  const [openCard, setOpenCard] = useState<boolean>(false);
  const [selectedData, setSelectedData] = useState<string[]>([]);
  const [currentCategory, setCurrentCategory] = useState<string>('');

  const handleCard = (key: keyof DataType) => {
    if (openCard && currentCategory === key) {
      setOpenCard(false);
      setSelectedData([]);
      setCurrentCategory('');
    } else {
      setOpenCard(true);
      setSelectedData(tabletsdata[key]);
      setCurrentCategory(key);
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  const headers = Object.keys(tabletsdata) as Array<keyof DataType>;

  const {t} = useTranslation();

  return (
    <div className='w-full h-screen start-center relative'>
      <GoBackHeader pageHeader='Filters' btnTxt='' displayBtn={false} />
      <div className='w-[90%] p-4 bg-white rounded-base start-col gap-y-4 mt-16'>
        {headers.map((key, index) => (
          <button
            key={`filter-${index}`}
            onClick={() => handleCard(key)}
            className='w-full px-2 center-between'
          >
            {key}
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        ))}
      </div>
      {openCard && (
        <div className='w-full h-screen bg-primary-shadow start-center gap-y-2 absolute inset-0 '>
          <GoBackHeader pageHeader={currentCategory} btnTxt='' displayBtn={false} />
          <div className='w-[90%] bg-white p-4 rounded-base center-col gap-y-4 mt-16'>
            {selectedData.map((item, index) => (
              <button key={index} className='w-full px-2 center-between'>
                {t(`${item}`)}
                <i className="fa-solid fa-chevron-right"></i>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TabletsFilters;
