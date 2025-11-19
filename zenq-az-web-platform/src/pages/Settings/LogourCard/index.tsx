import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface LogoutCardProps{
  onClick: () => void;
}

const LogoutCard: React.FC<LogoutCardProps> = ({onClick}) => {
  const navigate = useNavigate();
  const {t} = useTranslation();

  const handleLogout = async () => {
    try {
      await axios.post(
        'https://zenq.az:8081/api/v1/zeng/auth/logout',
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );
  
      console.log('Logout successful');
  
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user_id');
      localStorage.removeItem('user_group');
      navigate('/login');
    } catch (error: any) {
      console.error('Logout failed:', error.response?.data?.message || error.message);
      alert('Failed to logout. Please try again.');
    }
  };

  return (
    <div className='w-full h-screen bg-brand-gray bg-opacity-25 center absolute top-0 left-0'>
      <div className='w-[90%] lg:w-[500px] p-8 bg-white rounded-base flex flex-col items-center justify-center gap-y-8'>
        <button onClick={onClick} className='w-full text-right'>
          <i className="fa-solid fa-x"></i>
        </button>
        <h1 className="font-poppins font-bold text-3xl text-primary">{t("areYouSure?")}</h1>
        <button
          className='w-full p-4 bg-primary rounded-base font-poppins font-regular text-lg text-white center'
          onClick={handleLogout}
        >
          {t("logOut")}
        </button>
      </div>
    </div>
  );
};

export default LogoutCard;


