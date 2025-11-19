import React, {useState} from 'react';
import { useTranslation } from 'react-i18next';

const SortByBtn:React.FC = () => {
  const SortBy: string[] = ['newest', 'oldest', 'highToLow', 'lowToHigh'];
  
  const [showSortCard, setShowSortCard] = useState(false);
  const [selectedSort, setSelectedSort] = useState<string | null>(null);

  const handleSortCard = () => {
    setShowSortCard(!showSortCard);
  };

  const handleSortSelection = (sortOption: string) => {
    setSelectedSort(sortOption);
    setShowSortCard(false);
  };

  const {t} = useTranslation();

  return (
    <div className='w-full h-full bg-white rounded-base center relative flex items-center'>
      <button onClick={handleSortCard} className='w-full p-4 center-between font-poppins font-regular text-base text-brand-black'>
        {selectedSort ? t(selectedSort) : t("sortBy")}
        <i className={`fa-solid fa-chevron-${showSortCard ? 'down' : 'right'} text-base text-brand-black`}></i>
      </button>
      {showSortCard && 
        <div className='w-full p-4 start-col gap-y-4 bg-white rounded-base gap-x-2 absolute top-16 left-0 z-10'>
          {SortBy.map((text, index) => (
            <button 
              key={index} 
              onClick={() => handleSortSelection(text)} 
              className='w-full p-2 start'
            >
              {t(`${text}`)}
            </button>
          ))}
        </div>
      }
    </div>
  );
};

export default SortByBtn;
