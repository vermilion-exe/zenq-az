import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import GoBackHeader from '../../../components/goback-header';
import Banner from '../../../components/banner';
import AdvertSortBtn from './ProfileBody/ProfileAdvertSortBox/AdvertSortBtn';
import AdCard from '../../../components/ad-card';
import BottomNav from '../../../components/bottom-navigation';
import NoContentCard from '../../../components/no-content-card';

const UserProfile: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [advertStates, setAdvertStates] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState<string>('APPROVED');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userPhoneNumber, setUserPhoneNumber] = useState<string>('');
  const [userFirstName, setUserFirstName] = useState<string>('');
  const [userLastName, setUserLastName] = useState<string>('');
  const [phones, setPhones] = useState<any[]>([]);
  const [tablets, setTablets] = useState<any[]>([]); 
  const [laptops, setLaptops] = useState<any[]>([]); 
  const [sims, setSims] = useState<any[]>([]);
  const [accessories, setAccessories] = useState<any[]>([]);

  const { t } = useTranslation();
  const navigate = useNavigate();

  let isRefreshing = false;
  let refreshTokenPromise: any = null;

  // Track touch start position
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  // Minimum swipe distance to trigger a state change
  const minSwipeDistance = 50;

  // Handle touch start event
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.touches[0].clientX);
  };

  // Handle touch move event
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.touches[0].clientX);
  };

  // Handle touch end event
  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;

    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe || isRightSwipe) {
      const currentIndex = advertStates.indexOf(selectedState);
      let newIndex;

      if (isLeftSwipe) {
        newIndex = (currentIndex + 1) % advertStates.length;
      } else {
        newIndex = (currentIndex - 1 + advertStates.length) % advertStates.length;
      }

      setSelectedState(advertStates[newIndex]);
    }

    setTouchStartX(null);
    setTouchEndX(null);
  };

  const refreshAuthToken = async (refreshTokenValue: string | null) => {
    try {
      const response = await fetch('https://zenq.az:8081/api/v1/zeng/auth/refresh-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'refreshToken': refreshTokenValue?`Bearer `+refreshTokenValue:'',
        }
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      return data.access_token;
    } catch (error) {
      console.error('Error refreshing token:', error);
      console.log('removed tokens from local storage');
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      navigate('/login');
      throw error;
    }
  };

  const refreshToken = async () => {
    try {
      if(!isRefreshing) {
        isRefreshing = true;
        const refreshTokenValue = localStorage.getItem("refresh_token");
        if (!refreshTokenValue) {
          navigate('/login');
          console.error('No refresh token available');
        }

        refreshTokenPromise = refreshAuthToken(refreshTokenValue)
        .then((newToken) => {
          isRefreshing = false; 
          refreshTokenPromise = null;
          return newToken;
        })
        .catch((error) => {
          isRefreshing = false;
          refreshTokenPromise = null;
          console.error('Error refreshing token:', error);
          navigate('/login');
        });
      }

      return refreshTokenPromise;
    }
    catch (error) {
      console.error('Error refreshing token:', error);
      navigate('/login');
      throw error;
    }
  }

  const fetchWithTokenRefresh = async (url: string, options: RequestInit = {}) => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      navigate('/login');
      throw new Error('No access token available');
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        return response;
      }

      throw new Error(`Request failed with status ${response.status}`);
    } catch (error) {
      //console.error('API request failed:', error);

      const newToken = await refreshToken();

      const retryResponse = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${newToken}`,
        },
      });

      if (!retryResponse.ok) {
        throw new Error('Request failed after token refresh');
      }

      return retryResponse;
    }
  };

  useEffect(() => {
    // Fetch user details
    const fetchUserDetails = async () => {
      try {
        const response = await fetchWithTokenRefresh('https://zenq.az:8081/api/v1/zeng/auth');
        const data = await response.json();
        setUserFirstName(data.firstName || 'N/A');
        setUserLastName(data.lastName || 'N/A');
        setUserPhoneNumber(data.phoneNumber || 'N/A');
      } catch (error) {
        console.error('Error fetching user details:', error);
      }
    };

    fetchUserDetails();
  }, [navigate]);

  useEffect(() => {
    // Fetch advert states
    const fetchAdvertStates = async () => {
      try {
        const response = await fetchWithTokenRefresh('https://zenq.az:8081/api/v1/zeng/auth/advert-states');
        const data = await response.json();
        setAdvertStates(data);
      } catch (error) {
        console.error('Error fetching advert states:', error);
      }
    };

    fetchAdvertStates();
  }, [navigate]);

  useEffect(() => {
    const fetchAdverts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetchWithTokenRefresh(`https://zenq.az:8081/api/v1/zeng/auth/adverts?state=${selectedState}`);
        const data = await response.json();

        setPhones(data.phones || []);
        setTablets(data.tablets || []);
        setLaptops(data.laptops || []);
        setSims(data.sims || []);
        setAccessories(data.accessories || []);

        const firstAdvert = data.phones?.[0] || data.tablets?.[0] || data.laptops?.[0] || data.sims?.[0] || data.accessories?.[0];
        if (firstAdvert) {
          setUserFirstName(firstAdvert.user?.firstName || 'N/A');
          setUserPhoneNumber(firstAdvert.user?.phoneNumber || 'N/A');
        }
      } catch (error) {
        setError('Error fetching adverts');
        console.error('Error fetching adverts:', error);
      } finally {
        setLoading(false);
      }
    };
    if (selectedState) fetchAdverts();
  }, [selectedState, navigate]);

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isEmptyState = phones.length === 0 && tablets.length === 0 && sims.length === 0 && accessories.length === 0;

  return (
    <div className="center-col">
      {isSmallScreen ? (
        <GoBackHeader pageHeader="Profile" btnTxt="" displayBtn={false} onBack={() => navigate('/')} />
      ) : (
        <Banner />
      )}
      <div className="w-full lg:w-[1024px] center-col gap-y-8 mb-24 lg:mt-24 lg:mb-8">
        <div className="w-[90%] center-between mt-20">
          <div className="center gap-x-4">
            <i className="w-[36px] h-[36px] fa-solid fa-user bg-brand-gray rounded-full text-primary-shadow text-lg center"></i>
            <div className={`${isSmallScreen ? "start-col" : "start gap-x-2"}`}>
              <p className="font-poppins font-regular text-brand-black text-lg lg:text-xl">
                {`${userFirstName} ${userLastName}` || 'N/A'}
              </p>
              <p className="font-poppins font-regular text-brand-black text-lg lg:text-xl">
                {`${userPhoneNumber}` || 'N/A'}
              </p>
            </div>
          </div>
          <span className='center gap-x-4'>
            <div className="center gap-x-4">
              <Link to={'/settingsPage'}>
                <i className="fa-solid fa-cog text-brand-black"></i>
              </Link>
            </div>
            {userPhoneNumber === '994103282119' || userPhoneNumber === '994553333633' ? 
              <Link
                to={'/adminPanel'} className='font-poppins font-regular text-base text-brand-black px-2 py-1'>
                <i className="fa-solid fa-user-tie text-brand-black"></i>
              </Link>
              : ''}
          </span>
        </div>

        <div
          className="w-[90%] center-col gap-y-8"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="w-full start">
            <div className='w-[400px] lg:w-full start gap-x-4 lg:grid lg:grid-cols-4 overflow-x-scroll no-scrollbar'>
              {advertStates.map((state) => (
                <AdvertSortBtn
                  key={state}
                  btnTxt={state}
                  isSelected={selectedState === state}
                  onClick={() => setSelectedState(state)}
                />
              ))}
            </div>
          </div>
          {loading ? (
            <p className="text-lg font-semibold text-brand-gray">Loading...</p>
          ) : error ? (
            <p className="text-lg font-semibold text-red-500">{error}</p>
          ) : isEmptyState ? (
            <NoContentCard/>
          ) : (
            <>
              {[{ category: 'phone', items: phones }, { category: 'tablet', items: tablets }, { category: 'laptops', items: laptops }, { category: 'sim', items: sims }, { category: 'accessory', items: accessories }].map(({ category, items }) => (
                items.length > 0 && (
                  <div key={category} className="w-full">
                    <h2 className="font-poppins font-bold text-brand-black text-xl mb-4 lg:mb-8">{t(`${category}`)}</h2>
                    <div className="grid grid-cols-2 justify-items-center gap-4 lg:gap-y-16 md:grid-cols-3 lg:grid-cols-4">
                      {items.map((advert, index) => (
                        <AdCard
                          productCategoryName={category}
                          key={advert?.id || index}
                          id={advert?.id}
                          imageUrls={advert?.imageUrls || advert?.simProvider?.imageUrl}
                          price={advert?.price}
                          brand={advert?.brand?.name || advert?.simProvider?.name}
                          model={advert?.model?.name || advert?.number}
                          specs={`${advert?.ram?.capacity} RAM, ${advert?.mainMemory?.capacity} Storage`}
                          condition={advert?.condition}
                          city={advert?.district?.name}
                          published={new Date(advert?.dateCreated).toLocaleDateString()}
                          onClick={() => {}}
                        />
                      ))}
                    </div>
                  </div>
                )
              ))}
            </>
          )}
        </div>
        <BottomNav />
      </div>
    </div>
  );
};

export default UserProfile;