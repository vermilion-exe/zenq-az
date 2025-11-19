import React, {useState} from 'react';

import Button from '../../../../../components/button';

interface RequestDetailBoxProps{
    previewBrandName: string;
    previewModelName: string;
    previewPrice: string;
    previewCommentTxt: string;
}

const RequestDetailBox:React.FC<RequestDetailBoxProps> = ({previewBrandName, previewModelName, previewPrice, previewCommentTxt}) => {
  
    const [showCard, setShowCard] = useState(false);

    const handleCard = () => {
        setShowCard(!showCard);
    }
  
    return (
    <div className='w-full h-[60%] p-4 start-col gap-y-4'>
        <div className='w-full start-col'>
            <h1 className="font-poppins font-semibold text-brand-black text-xl">{previewBrandName}</h1>
            <h1 className="font-poppins font-semibold text-brand-black text-xl">{previewModelName}</h1>
            <h1 className="font-poppins font-semibold text-brand-black text-xl">{previewPrice}</h1>
        </div>
        <div className='w-full h-[200px] p-4 bg-primary-shadow rounded-base start'>
            <p className='font-poppins font-regular text-brand-black text-lg'>
                {previewCommentTxt}
            </p>
        </div>
        <div className='w-full center-col gap-y-2'>
            <Button bgColor='primary' btnTxt='accept' txtColor='white'  onClick={handleCard}/>
            <Button bgColor='brand-black' btnTxt='reject' txtColor='transparent'  onClick={() => {}}/>
        </div>
        {showCard && 
            <div className='w-full h-screen bg-black bg-opacity-75 center absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2'>
                <div className='w-[300px] bg-white rounded-base p-8 center-col gap-y-4'>
                <button onClick={handleCard} className='w-full text-right'>
                    <i className="fa-solid fa-x"></i>
                </button>
                    <h1 className='font-poppins font-semibold text-brand-black text-3xl'>Are You Sure?</h1>
                    <Button bgColor='primary' txtColor='white' onClick={() => {}} btnTxt='YES'  />   
                </div>
            </div>
        }
    </div>
  )
}

export default RequestDetailBox;