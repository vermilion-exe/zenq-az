import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../../../store/store';
import { Link } from 'react-router-dom';

const ProfileDetailBar: React.FC = () => {
  
  const phoneNumber = useSelector((state: RootState) => state.user.phoneNumber) || localStorage.getItem('phoneNumber');


  return (
    <div className="w-[90%] center-between mt-20">
      <div className="center gap-x-4">
        <i className="w-[36px] h-[36px] fa-solid fa-user bg-brand-gray rounded-full text-primary-shadow text-lg center"></i>
        <p className="font-poppins font-regular text-brand-black text-xl">
          {phoneNumber}
        </p>
      </div>
      <div className="center gap-x-4">
        <Link to={'/settingsPage'}>
          <i className="fa-solid fa-cog text-brand-black"></i>
        </Link>
      </div>
    </div>
  );
};

export default ProfileDetailBar;
