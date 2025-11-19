import React, {useState} from 'react'
import { Link } from 'react-router-dom';

const TermsConditionContainer:React.FC = () => {

    const [check, setCheck] = useState(false);

    const handelCheck = () => {
        setCheck(!check);
    }

  return (
    <div className='w-full center mt-8'>
        <div className='w-[90%] center-start gap-x-4'>
            <button onClick={handelCheck} className={`w-[18px] h-[18px] ${check ? 'bg-primary' : 'bg-white'} rounded-sm center`}>
                {check ? <i className="fa-solid fa-check text-white"></i> : ''}
            </button>
            <Link to={'/termsConditionsCard'} className='bg-transparent font-poppins font-semibold text-lg text-brand-black'>
                Terms & Conditions
            </Link>
        </div>
    </div>
  )
}

export default TermsConditionContainer;