import React from 'react'

import DetailSection from './DetailSection';

interface AddDetailCardProps {
  filterData: string[]
}

const AddDetailCard:React.FC<AddDetailCardProps> = ({filterData}) => {
  return (
    <div className='w-full flex items-center justify-center'>
        <div className="w-[90%] flex flex-col items-start justify-start gap-y-4">
          
          {filterData.length > 0 ? (
              filterData.map((item, index) => (
                <DetailSection key={index} secTxt={item} />
              ))
            ) : (
              <p className='text-sm font-poppins text-gray-700'>No data available</p>
          )}
        </div>
    </div>
  )
}

export default AddDetailCard