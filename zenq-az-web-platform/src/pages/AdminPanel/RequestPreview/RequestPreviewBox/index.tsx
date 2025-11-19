import React from 'react'

import RequestImgBox from './ReqeustImgBox';
import RequestDetailBox from './RequestDetailBox';

import testImg from '../../../../assets/images/images.jpeg'

const RequestPreviewBox:React.FC = () => {
  return (
    <div className='w-[90%] lg:h-[800px] bg-white rounded-base start-col'>
        <RequestImgBox boxImg={testImg}/>
        <RequestDetailBox previewBrandName='Apple' previewModelName='iPhone 14' previewPrice='2200AZN' previewCommentTxt='I have used this for for about a year and I want to sell it just because I am a broke guy, and I need money to buy a present to my girlfriend.'/>      
    </div>
  )
}

export default RequestPreviewBox;