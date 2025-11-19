import React from 'react'
import { Link } from 'react-router-dom';

interface RequestPreviewCardProps{
  productCategory: string;  
  requestBrand: string;
  requestModel: string;
  requestUser: string;
  idNumber: string;
 requestTime: string;
}

const RequestPreviewCard:React.FC<RequestPreviewCardProps> = ({requestBrand, requestModel, requestUser, idNumber, productCategory, requestTime}) => {
  return (
    <div className='w-[90%] h-[100px] bg-white rounded-base center-between p-4'>
        <div className='start-col'>
            <p>{requestBrand}</p>
            <p>{requestModel}</p>
            <p>{requestUser}</p>
            <p>{requestTime}</p>
        </div>
        <Link state={{idNumber, productCategory}} to={'/requestPreview'} className='w-[100px] h-[50px] bg-primary rounded-base center font-poppins font-regular text-white text-xl'>
            review
        </Link>
    </div>
  )
}

export default RequestPreviewCard;