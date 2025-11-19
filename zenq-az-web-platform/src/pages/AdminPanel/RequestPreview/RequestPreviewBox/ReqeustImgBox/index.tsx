import React from 'react'

interface ReqeustImgBoxProps{
    boxImg: string;
}

const RequestImgBox:React.FC<ReqeustImgBoxProps> = ({boxImg}) => {
  return (
    <img src={boxImg} alt="" className='w-full h-[40%] bg-blue-400 rounded-t-base' />
  )
}

export default RequestImgBox;