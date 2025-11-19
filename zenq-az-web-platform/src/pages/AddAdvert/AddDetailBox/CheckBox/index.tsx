import React, {useState} from 'react'
import { useTranslation } from 'react-i18next';

interface checkBoxProps {
    btnTxt: string;
}

const CheckBox: React.FC<checkBoxProps> = ({btnTxt}) => {

  const [check, setCheck] = useState(false);
  const {t} = useTranslation();


  const handleCheck = () => {
    setCheck(!check);
  }

  return (
    <button onClick={handleCheck} className={`bg-transparent p-2 flex items-center justify-center gap-x-2`}>
        <div className="w-[20px] h-[20px] bg-transparent border-[1px] border-brand-black rounded-full flex items-center justify-center "></div>
        <p className="font-poppins font-light text-base text-brand-black ">{t(`${btnTxt}`)}</p>        
    </button>
  )
}

export default CheckBox;