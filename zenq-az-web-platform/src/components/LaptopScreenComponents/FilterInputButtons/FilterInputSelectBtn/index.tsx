import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface InputSelectBtnProps {}

const FilterInputSelectBtn: React.FC<InputSelectBtnProps> = ({}) => {
  
  const [selected, setSelected] = useState<string | null>('All');

  const handleSelect = (buttonName: string) => {
    setSelected(buttonName);
  };

  const {t} = useTranslation();

  return (
    <div className="w-full h-[60px] bg-white rounded-base grid grid-cols-3 justify-items-center">
      <button
        onClick={() => handleSelect('All')}
        className={`w-full h-full ${
          selected === 'All' ? 'bg-primary text-white' : 'bg-white text-brand-black'
        } rounded-l-base font-popins font-regular text-base border-r-[1px] border-brand-black p-4`}
      >
        {t("all")}
      </button>
      <button
        onClick={() => handleSelect('New')}
        className={`w-full h-full ${
          selected === 'New' ? 'bg-primary text-white' : 'bg-white text-brand-black'
        } font-popins font-regular text-base border-r-[1px] border-brand-black p-4`}
      >
        {t("new")}
      </button>
      <button
        onClick={() => handleSelect('Used')}
        className={`w-full h-full ${
          selected === 'Used' ? 'bg-primary text-white' : 'bg-white text-brand-black'
        } rounded-r-base font-popins font-regular text-base p-4`}
      >
        {t("used")}
      </button>
    </div>
  );
};

export default FilterInputSelectBtn;
