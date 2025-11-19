import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const Categories = [
  "Phones",
  "Tablets",
  "SIM Cards",
  "Accessories"
] as const;

const AddTechDetailBox: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<(typeof Categories)[number] | null>("Phones");

  const {t} = useTranslation();

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);



  return (
    <div className='w-full flex items-center justify-center mt-8'>
      <div className="w-[90%] h-[90%] bg-white rounded-base p-4 center-col gap-y-4">
        <div className='w-full start'>
          <h1 className='w-full start font-poppins font-bold text-brand-black text-xl'>2) {t("stepTwo")}</h1>
        </div>
        <div className='w-full h-full flex flex-col items-start justify-start gap-y-4 lg:grid lg:grid-cols-4 lg:gap-8'>
          {!isSmallScreen && 
            Categories?.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`w-full p-4 rounded-base font-poppins text-lg ${selectedCategory === category ? 'bg-primary text-white' : 'bg-primary-shadow'}`}
              >
                {t(`${category}`)}
              </button>
            ))
          }


          {isSmallScreen &&
            Categories?.map((category, index) => (
              <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`w-full p-4 rounded-base font-poppins text-md lg:text-lg ${selectedCategory === category ? 'bg-primary text-white' : 'bg-primary-shadow'}`}
              >
                {t(`${category}`)}
              </button>
            ))
          }


          {!isSmallScreen && (
            <>
              <button className='w-[200px] h-[60px] p-4 bg-primary-shadow rounded-base center-between font-poppins font-regular text-base text-brand-black'>
                <input
                placeholder={t('price') + ' 1-10000azn'}
                type="number"
                className='w-full border-b-[1px] border-brand-black bg-transparent outline-none'
                min={1} 
                max={10000}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (value > 10000) {
                    e.target.value = "10000"; 
                  } else if (value < 1) {
                    e.target.value = "1"; 
                  }
                }}
              />
              </button>

            </>
          )}

          <div className='w-full flex items-center justify-between lg:hidden'>
            <input className='w-[80%] border-b-[1px] border-brand-black px-4 py-2 outline-none font-poppins font-light text-brand-black text-base placeholder-brand-black' placeholder={t('price')} type='number' />
            <button className='w-[20%] bg-primary rounded-base p-1 flex items-center justify-center'>
              <p className="font-poppins font-regular text-base text-white">AZN</p>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddTechDetailBox;
