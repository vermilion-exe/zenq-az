import React, {useState} from 'react'

import AddDetailCard from '../DetailCard';
import { useTranslation } from 'react-i18next';

interface detailButtonProps {
    btnTxt: string;
    data: string[];
}

const DetailButton: React.FC<detailButtonProps> = ({btnTxt, data}) => {
  
  const [showDetailCard, setShowDetailCard] = useState(false);

  const handleDetailCard = () => {
    setShowDetailCard(!showDetailCard)
  }

  const {t} = useTranslation();
  
  
  return (
    <>
      <button onClick={handleDetailCard} className='w-full px-4 py-2 border-b-[1px] border-brand-black flex items-center justify-between'>
          <h1 className="font-poppins font-light text-brand-black text-base">{t(`${btnTxt}`)}</h1>
          <i className={`fa-solid fa-chevron-${showDetailCard ? 'down' : 'right'} text-base text-brand-black`}></i>
      </button>
      {showDetailCard && 
        <AddDetailCard filterData={data}/>
      }
    </>
  )
}

export default DetailButton;