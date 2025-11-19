import React from 'react';

interface PhonePreviewImgBoxProps{
    previewImg: string;
}


const PhonePreviewImgBox:React.FC<PhonePreviewImgBoxProps> = ({previewImg,}) => {
  return (
    <div className='w-full h-[300px] bg-white relative lg:h-[500px] lg:rounded-base'>
        <img src={previewImg} alt="" className='w-full h-full lg:rounded-base' />
        <button className='bg-transparent absolute top-5 right-5'>
          <i className="fa-regular fa-heart text-[32px] text-brand-gray"></i>
        </button>
    </div>
  )
}

export default PhonePreviewImgBox;