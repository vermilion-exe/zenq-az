import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface ToggleBtnProps {
  btnTxt: string;
  btnIcon?: string;
  getLogoUrl?: (item: any) => string;
  data: { [key: string]: any }[];
  labelKey: string;
  isOpen: boolean;
  onToggle: () => void;
  onItemClick: (type: any) => void;
  onSort: (type: any) => void;
  clearFilters?: boolean;
}

const FilterInputToggleBtn: React.FC<ToggleBtnProps> = ({ 
  btnTxt, 
  btnIcon, 
  getLogoUrl, 
  data, 
  labelKey, 
  isOpen, 
  onToggle, 
  onItemClick, 
  onSort, 
  clearFilters 
}) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (clearFilters) {
      setSelectedItem(null);
    }
  }, [clearFilters]);

  const handleItemClick = (item: any) => {
    setSelectedItem(item[labelKey]);
    onItemClick(item);
    onToggle();
    onSort(item);
  };

  // Sort data alphabetically by the translated label
  const sortedData = [...data]
    .filter(item => item !== null)
    .sort((a, b) => {
      const textA = t(a[labelKey]).toLowerCase();
      const textB = t(b[labelKey]).toLowerCase();
      return textA.localeCompare(textB);
    });

  const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 1024); // Tailwind lg breakpoint is 1024px
    };
  
  useEffect(() => {
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="w-full relative">
      <button 
        onClick={onToggle} 
        className="w-full h-catbtn lg:h-[60px] bg-white rounded-base center-between p-4 outline-none hover:bg-gray-50 transition-colors"
      >
        <div className='center gap-x-4'>
          {btnIcon && (
            <i className={`w-[18px] h-full center fa-solid fa-${btnIcon} text-primary`}></i>
          )}
          <p className="font-poppins font-regular text-brand-black text-xs lg:text-base truncate max-w-[120px] lg:max-w-[160px]">
            {selectedItem ? t(selectedItem) : t(btnTxt)}
          </p>
        </div>
        <i className={`fa-solid fa-chevron-${isOpen ? 'down' : 'right'} text-base text-brand-gray`}></i>
      </button>

      {isOpen && (
        <div className="w-full h-screen fixed top-0 left-0 z-50 lg:w-[250px] lg:max-h-[400px] bg-white rounded-base p-4 start-col gap-y-2 overflow-y-auto lg:absolute lg:top-16 lg:left-0 lg:transform lg:translate-x-0 lg:z-10 shadow-lg">
          {isSmallScreen &&
            <div className="w-full p-2 center relative border-b border-gray-100 pb-4 mb-2">
              <p className="font-poppins font-medium text-[16px] text-brand-black">
                {t(btnTxt)}
              </p>
              <button 
                onClick={onToggle} 
                className="absolute left-4 top-1/2 -translate-y-1/2"
              >
                <div className='w-full h-full center gap-x-2'>
                  <i className="fa-solid fa-chevron-left font-bold text-brand-gray text-icon-size"></i>
                  <span className="font-poppins font-bold text-brand-gray text-sm">
                    {t("back")}
                  </span>
                </div>
              </button>
            </div>
          }

          {sortedData.length === 0 ? (
            <p className="font-poppins text-brand-black text-xs lg:text-base p-2">
              {t("noOptionsAvailable")}
            </p>
          ) : (
            <div className="w-full grid grid-cols-1 gap-1 mb-32">
              {sortedData.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleItemClick(item)}
                  className={`w-full p-3 rounded-lg hover:bg-gray-50 transition-colors text-left ${
                    selectedItem === item[labelKey] ? 'bg-primary bg-opacity-10' : ''
                  }`}
                >
                  <div className='w-full start gap-x-3 items-center'>
                    {getLogoUrl && (
                      <div className="w-8 h-8 flex-shrink-0 center bg-gray-100 rounded-full overflow-hidden">
                        <img 
                          src={getLogoUrl(item)} 
                          alt={item[labelKey]} 
                          className='w-full h-full object-contain p-1'
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <p className={`font-poppins font-regular text-left text-sm lg:text-base ${
                      selectedItem === item[labelKey] ? 'text-primary font-medium' : 'text-brand-black'
                    }`}>
                      {t(`${item[labelKey]}`)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterInputToggleBtn;