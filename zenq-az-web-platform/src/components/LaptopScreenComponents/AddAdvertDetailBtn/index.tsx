import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';


interface AddAdvertDetailBtnProps {
  btnTxt: string;
  data:  { [key: string]: any }[] | undefined;
  labelKey: string;
  isOpen: boolean;
  
  onToggle: () => void;
  onItemClick: (type: any) => void;
}

const AddAdvertDetailBtn: React.FC<AddAdvertDetailBtnProps> = ({ btnTxt, data, labelKey, isOpen, onToggle, onItemClick }) => {
  
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  
  const {t} = useTranslation();

  const handleItemClick = (item: any) => {
    setSelectedItem(item[labelKey]);
    onItemClick(item); 
    onToggle();
  };
 

  return (
    <div className={`w-full relative ${ data === undefined ? "hidden" : "block" }`}>
      <button onClick={onToggle} className="w-full h-[60px] bg-primary-shadow rounded-base center-between p-4 outline-none">
        <p className="font-poppins font-regular text-brand-black text-base">
          {selectedItem ? t(selectedItem) : t(btnTxt)}
        </p>
        <i className={`fa-solid fa-chevron-${isOpen ? 'down' : 'right'} text-base text-brand-black`}></i>
      </button>
      {isOpen && data !== undefined && (
        <div className="h-[300px] no-scrollbar lg:w-[200px] lg:max-h-[400px] bg-white rounded-base p-4 start-col gap-y-2 overflow-y-scroll lg:absolute lg:top-16 lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:z-10">
          {[...data]
            .sort((a, b) => t(a[labelKey]).localeCompare(t(b[labelKey])))
            .map((item, index) => (
              <button
                key={index}
                onClick={() => handleItemClick(item)}
                className="w-full start p-2 text-left"
              >
                {t(item[labelKey])}
              </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddAdvertDetailBtn;

