import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ProfileAdvertBox: React.FC = () => {
  const [hasContent, _setHasContent] = useState(false); // Fixed typo: 'sethasContent' to 'setHasContent'
  const { t } = useTranslation();

  return (
    <>
      {hasContent ? (
        <div className="w-full grid grid-cols-2 justify-items-center gap-4 md:grid-cols-3 lg:grid-cols-4">
          
        </div>
      ) : (
        <div className="w-full h-[500px] center">
          <div className="w-[300px] h-[300px] bg-white rounded-base center-col gap-y-4 lg:w-[400px] lg:h-[400px]">
            <i className="fa-solid fa-square-xmark text-primary-light text-8xl lg:text-9xl"></i>
            <p className="font-poppins font-bold text-brand-black text-xl lg:text-3xl">{t('noContent')}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileAdvertBox;
