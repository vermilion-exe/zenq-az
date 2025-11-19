import React from 'react';
import { Link } from 'react-router-dom';

const BottomNav: React.FC = () => {

  const token = localStorage.getItem('access_token');

  return (
    <div className='w-full h-bottomtab bg-white rounded-t-base flex items-center justify-between px-8 py-2 fixed bottom-0 z-30 sm:px-16 lg:hidden'>
      <button className="w-icon-btn h-icon-btn flex items-center justify-center rounded-full">
        <Link to={'/'}>
          <i className="fa-solid fa-house text-primary text-2xl"></i>
        </Link>
      </button>
      <button className="w-icon-btn h-icon-btn flex items-center justify-center rounded-full">
        <Link to='/likedPage'>
          <i className="fa-solid fa-heart text-primary text-2xl"></i>
        </Link>
      </button>
      <button className="w-icon-btn h-icon-btn flex items-center justify-center rounded-full">
        <Link to={token ? '/addAdvert' : '/signUp'}>
          <i className="fa-solid fa-plus text-primary text-2xl"></i>
        </Link>
      </button>
      <button className="w-icon-btn h-icon-btn flex items-center justify-center rounded-full">
        <Link to={token ? '/userProfile' : '/signUp'}>
          <i className="fa-solid fa-user text-primary text-2xl"></i>
        </Link>
      </button>
      <button className="w-icon-btn h-icon-btn flex items-center justify-center rounded-full">
        <Link to={token ? '/settingsPage' : '/signUp'}>
          <i className="fa-solid fa-gear text-primary text-2xl"></i>
        </Link>
      </button>
    </div>
  );
}

export default BottomNav;
