import React from 'react'
import { Link } from 'react-router-dom';


const TabletsFilterButton:React.FC = () => {
  return (
    <>
        <Link to={'/tabletsfilters'} className='w-full h-catbtn bg-white px-4 y rounded-base flex items-center justify-between gap-x-4 shadow-sm'>
            <div className='flex items-center justify-center gap-x-4'>
                <i className='fa-solid fa-filter text-primary'></i>
                <p className="font-poppins text-xs text-brand-black">
                    FIlters   
                </p>
            </div>
            <i className="fa-solid fa-chevron-right"></i>
        </Link>
  </>
  )
}

export default TabletsFilterButton;