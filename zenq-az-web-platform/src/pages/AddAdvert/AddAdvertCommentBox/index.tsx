import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const AdvertCommentBox: React.FC = () => {
  const { t } = useTranslation();
  const [charCount, setCharCount] = useState(0);
  const maxLength = 500;

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCharCount(e.target.value.length);
  };

  return (
    <div className='w-full h-[300px] center relative'>
      <div className='w-[90%] h-[90%] p-4 rounded-base bg-white center-col gap-y-4 relative'>
        <h1 className='w-full start font-poppins font-bold text-brand-black text-xl'>3) {t("stepThree")}</h1>
        <textarea
          placeholder={t('yourComment')}
          maxLength={maxLength}
          onChange={handleInputChange}
          className='w-full h-full p-4 rounded-base bg-primary-shadow outline-none font-poppins text-lg text-brand-black resize-none'
        />
        <div className='absolute bottom-10 right-10 text-lg text-brand-gray font-poppins font-semibold'>
          {charCount}/{maxLength}
        </div>
      </div>
    </div>
  );
};

export default AdvertCommentBox;
