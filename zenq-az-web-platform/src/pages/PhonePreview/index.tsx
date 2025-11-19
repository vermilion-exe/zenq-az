import React, { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useSwipeable } from 'react-swipeable';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../../store/likedAdsSlice';
import { RootState } from '../../store/store';
import { motion } from 'framer-motion';

import GoBackHeader from '../../components/goback-header';
import Banner from '../../components/banner';
import AdCard from '../../components/ad-card';
import PhonePreviewCallBtn from './PhonePreviewDetailsBox/PhonePreviewCallBtn';
import TechDetailSection from './PhonePreviewDetailsBox/PhonePreviewTechDetails/TechDetailSection';
import Button from '../../components/button';
import Footer from '../../components/footer';

const PhonePreview: React.FC = () => {
  const location = useLocation();
  const { id: urlId, productCategory: urlProductCategory } = useParams<{ 
    id: string; 
    productCategory: string 
  }>();
  const locationState = location.state || {};
  
  // Use either state from navigation or URL params
  const id = locationState.id || urlId;
  const productCategory = locationState.productCategory || urlProductCategory;
  

  const [isLgScreen, setIsLgScreen] = useState<boolean>(window.innerWidth >= 1024);
  const [phones, setPhones] = useState<any[]>([]);
  const [tablets, setTablets] = useState<any[]>([]);
  const [laptops, setLaptops] = useState<any[]>([]);
  const [sims, setSİMS] = useState<any[]>([]);
  const [accs, setAccs] = useState<any[]>([]);
  const [phone, setPhone] = useState<any | null>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isImgClicked, setIsImgClicked] = useState(false);
  const [isAllImgsClicked, setIsAllImgsClicked] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right' | null>(null);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [clickedBin, setClickedBin] = useState<boolean>(false);
  const [currentUserPhone, setCurrentUserPhone] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const likedAds = useSelector((state: RootState) => state.likedAds.likedAds);

  const getSeenCount = (adId: string): number => {
    const seenData = JSON.parse(localStorage.getItem('seenCounts') || '{}');
    return seenData[adId] || 0;
  };

  const [seenCount, _setSeenCount] = useState<number>(getSeenCount(id));
  

  const formatPrice = (price: string) => {
    const numericPrice = parseFloat(price);
  
    if (isNaN(numericPrice)) {
      throw new Error('Invalid price input. Price must be a valid number.');
    }
  
    return new Intl.NumberFormat('en-US', {
      style: 'decimal',
      useGrouping: true,
    })
      .format(numericPrice)
      .replace(/,/g, '\u00A0'); 
  };

  useEffect(() => {
    const handleResize = () => {
      setIsLgScreen(window.innerWidth >= 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleImageClick = () => {
    setIsImgClicked(!isImgClicked);
  };

  const handleAllImagesClick = () => {
    setIsAllImgsClicked(!isAllImgsClicked);
  };

  const handleDoubleClick = () => {
    setIsZoomed(!isZoomed);
  };

  const handleLike = () => {
    if (!phone) return;

    dispatch(toggleLike({
      id: phone.id,
      imageUrls: phone.imageUrls,
      price: phone.price,
      brand: phone.brand?.name,
      model: phone.model?.name,
      specs: `${phone.ram?.capacity}/${phone.mainMemory?.capacity}`,
      condition: phone.condition,
      city: phone?.district?.name,
      published: new Date(phone.dateCreated).toLocaleDateString(),
      productCategoryName: productCategory,
    }));
  };

  const handleBin = () => {
    setClickedBin(!clickedBin);
  }

  const fetchPhones = async () => {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      const token = localStorage.getItem("access_token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/phone`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setPhones(data.phones); 
    } catch (error) {
      console.error("Failed to fetch phones:", error);
    }
  };

  useEffect(() => {
    fetchPhones();
  }, []);

  const fetchTablets = async () => {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      const token = localStorage.getItem("access_token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/tablet`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setTablets(data.tablets); 
    } catch (error) {
      console.error("Failed to fetch tablets:", error);
    }
  };

  useEffect(() => {
    fetchTablets();
  }, []);

  const fetchLaptops = async () => {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      const token = localStorage.getItem("access_token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/laptop`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setLaptops(data.laptops); 
    } catch (error) {
      console.error("Failed to fetch laptops:", error);
    }
  };

  useEffect(() => {
    fetchLaptops();
  }, []);
  
  const fetchSİMS = async () => {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      const token = localStorage.getItem("access_token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/sim`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setSİMS(data.sims); 
    } catch (error) {
      console.error("Failed to fetch sims:", error);
    }
  };

  useEffect(() => {
    fetchSİMS();
  }, []);
  
  const fetchAccs = async () => {
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      const token = localStorage.getItem("access_token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/accessory`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setAccs(data.accessories); 
    } catch (error) {
      console.error("Failed to fetch accessories:", error);
    }
  };

  useEffect(() => {
    fetchAccs();
  }, []);

  const fetchPhonesById = async () => { 
    if (!id || !productCategory) return;
    
    setLoading(true);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      const token = localStorage.getItem("access_token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/${productCategory}/${id}`,
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        // If unauthorized (401/403), try without token
        if (response.status === 401 || response.status === 403) {
          const retryResponse = await fetch(
            `https://zenq.az:8081/api/v1/zeng/${productCategory}/${id}`,
            {
              method: "GET",
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          
          if (!retryResponse.ok) {
            throw new Error(`HTTP error! status: ${retryResponse.status}`);
          }
          
          const data = await retryResponse.json();
          setPhone(data);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setPhone(data);
    } catch (error) {
      console.error("Failed to fetch phone:", error);
      setPhone(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPhonesById();
  }, [id, productCategory]);

  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) {
        setCurrentUserPhone(null);
        return;
      }

      const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      };

      const response = await fetch(
        "https://zenq.az:8081/api/v1/zeng/auth",
        {
          method: "GET",
          headers: headers,
        }
      );

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("access_token");
          setCurrentUserPhone(null);
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setCurrentUserPhone(data.phoneNumber);
    } catch (error) {
      console.error("Failed to fetch current user:", error);
      setCurrentUserPhone(null);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const deleteAdvert = async () => {
    try {
      const token = localStorage.getItem("access_token");
      if (!token) {
        alert(t("loginToDelete"));
        return;
      }

      const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      };

      let endpoint;
      switch(productCategory) {
        case 'phone':
          endpoint = `https://zenq.az:8081/api/v1/zeng/phone/${id}`;
          break;
        case 'tablet':
          endpoint = `https://zenq.az:8081/api/v1/zeng/tablet/${id}`;
          break;
        case 'laptop':
          endpoint = `https://zenq.az:8081/api/v1/zeng/laptop/${id}`;
          break;
        case 'sim':
          endpoint = `https://zenq.az:8081/api/v1/zeng/sim/${id}`;
          break;
        case 'accessory':
          endpoint = `https://zenq.az:8081/api/v1/zeng/accessory/${id}`;
          break;
        default:
          throw new Error('Invalid product category');
      }

      const response = await fetch(endpoint, {
        method: "DELETE",
        headers: headers,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      window.location.href = '/';
    } catch (error) {
      console.error("Failed to delete advert:", error);
      alert(t("deleteFailed"));
    } finally {
      setClickedBin(false);
    }
  };

  const handleNext = () => {
    if (productCategory === "sim") return;
    setSlideDirection('left');
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % phone.imageUrls.length);
      setSlideDirection(null);
    }, 100);
  };
  
  const handlePrev = () => {
    if (productCategory === "sim") return;
    setSlideDirection('right');
    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + phone.imageUrls.length) % phone.imageUrls.length);
      setSlideDirection(null);
    }, 100);
  };

  const mainHandlers = useSwipeable({
    onSwipedLeft: () => handleNext(),
    onSwipedRight: () => handlePrev(),
    trackMouse: true,
  });
  
  const fullscreenHandlers = useSwipeable({
    onSwipedLeft: () => handleNext(),
    onSwipedRight: () => handlePrev(),
    trackMouse: true,
  });
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleCall = () => {
    const rawNumber = phone?.user?.phoneNumber || "";
    const formattedNumber = rawNumber.startsWith("+") ? rawNumber : `+${rawNumber}`;
    window.location.href = `tel:${formattedNumber}`;
  };

  if (loading) {
    return <div className="w-full h-screen"></div>;
  }

  if (!phone) {
    return (
      <div className="w-full h-screen center-col gap-y-4">
        <p className="text-lg font-semibold">{t("errorLoadingData")}</p>
        <button 
          onClick={fetchPhonesById}
          className="px-4 py-2 bg-primary text-white rounded-lg"
        >
          {t("retry")}
        </button>
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/phone-preview/${productCategory}/${id}`;
  

  return (
    <motion.div 
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -300, opacity: 0 }}
      transition={{ type: 'tween', duration: 0.6, ease: 'easeOut' }}
      className="center-start-col lg:gap-y-2"
    >
      {isLgScreen ? <Banner /> : <GoBackHeader pageHeader="phonePreview" btnTxt="" displayBtn={false} />}
      
      <div className='w-full lg:w-[1024px] lg:h-[440px] max-w-4xl lg:start lg:gap-x-4 mt-12 lg:mt-36'>
        <div className='relative w-full h-72 lg:h-full bg-black center lg:rounded-lg overflow-hidden' {...mainHandlers}>
          <button
            className="w-[32px] h-[32px] p-4 rounded-full bg-white center absolute top-5 right-14 z-10"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `${phone.brand?.name || phone.simProvider?.name || phone.name} - ${formatPrice(phone?.price)} AZN`,
                  text: `Check out this ${productCategory} for sale: ${phone.brand?.name || ''} ${phone.model?.name || ''} ${phone.name || ''}`,
                  url: shareUrl,
                }).catch((error) => console.error("Error sharing:", error));
              } else if (navigator.clipboard?.writeText) {
                navigator.clipboard.writeText(shareUrl)
                  .then(() => alert(t("linkCopied")))
                  .catch((error) => console.error("Error copying link:", error));
              } else {
                prompt(t("copyLink"), shareUrl);
              }
            }}
          >
            <i className="fa-regular fa-share-from-square text-brand-gray text-lg"></i>
          </button>

          <button onClick={handleLike} className='w-[32px] h-[32px] p-4 rounded-full bg-white center absolute top-5 right-2 z-10'>
            {likedAds.some((ad) => ad.id === phone.id) ? (
              <i className="fa-solid fa-heart text-primary text-lg"></i>
            ) : (
              <i className="fa-regular fa-heart text-brand-gray text-lg"></i>
            )}
          </button>

          {productCategory === "sim" ? (
            <img onClick={handleImageClick} src={phone.simProvider.imageUrl} alt="SIM" className='w-full h-full object-cover' />
          ) : (
            <>
              <div className="w-full h-full relative overflow-hidden">
                {phone.imageUrls.map((imageUrl: string, index: number) => (
                  <img
                    onClick={handleImageClick}
                    key={index}
                    src={imageUrl}
                    alt="Phone"
                    className={`w-full h-full object-cover absolute top-0 left-0 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                      index === currentImageIndex 
                        ? 'translate-x-0 opacity-100'
                        : slideDirection === 'left'
                          ? (index === (currentImageIndex + 1) % phone.imageUrls.length 
                              ? 'translate-x-full opacity-0' 
                              : '-translate-x-full opacity-0')
                          : (index === (currentImageIndex - 1 + phone.imageUrls.length) % phone.imageUrls.length 
                              ? '-translate-x-full opacity-0' 
                              : 'translate-x-full opacity-0')
                    }`}
                  />
                ))}
              </div>
              {isLgScreen && (
                <>
                  <button onClick={handlePrev} className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full">
                    <i className="fa-solid fa-chevron-left"></i>
                  </button>
                  <button onClick={handleNext} className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full">
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </>
              )}
              {isSmallScreen &&
                <button onClick={handleAllImagesClick} className="absolute bottom-2 left-2 bg-white bg-opacity-75 text-black text-sm px-2 py-1 rounded">
                  {t("imgCollage")}
                </button>}
              <div className="absolute bottom-2 right-2 bg-white bg-opacity-75 text-black text-sm px-2 py-1 rounded">
                {`${currentImageIndex + 1} / ${phone.imageUrls.length}`}
              </div>
            </>
          )}
        </div>

        {isAllImgsClicked && 
          <div className='w-full h-screen fixed top-0 left-0 bg-white z-50 start-col gap-y-4 '>
            <div className="w-full p-4 center relative">
              {t("imgCollage")}
              <button onClick={handleAllImagesClick} className="absolute left-8 top-1/2 -translate-y-1/2 center gap-x-2">
                <i className="fa-solid fa-chevron-left text-brand-gray"></i>
                <p className="font-poppins font-bold text-brand-gray text-sm">{t("back")}</p>
              </button>
            </div>

            <div className='w-full h-[850px] pb-16 flex flex-col items-center justify-start gap-y-4 overflow-y-scroll'>
              {phone?.imageUrls?.map((imageUrl: string, index: number) => (
                <button
                  onClick={handleAllImagesClick}
                  key={index}
                  className="w-[90%] h-[500px]"
                >
                  <img
                    src={imageUrl}
                    alt={`Product Image ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        }

        {isImgClicked && 
          <div className='w-full h-[100%] center bg-black fixed top-0 left-0 z-50 overflow-hidden transition' {...fullscreenHandlers}>
            <div className='w-full h-full col-between '>
              <div className="w-full text-white text-sm p-4 grid grid-cols-3 items-center">
                <button onClick={handleImageClick} className="justify-self-start">
                  <i className="fa-solid fa-x text-white text-xl"></i>
                </button>

                <div className="justify-self-center">
                  {`${currentImageIndex + 1} / ${productCategory !== 'sim' ? phone?.imageUrls?.length : 1}`}
                </div>

                {isLgScreen && (
                  <>
                    <button onClick={handlePrev} className="absolute left-10 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full">
                      <i className="fa-solid fa-chevron-left"></i>
                    </button>
                    <button onClick={handleNext} className="absolute right-10 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full">
                      <i className="fa-solid fa-chevron-right"></i>
                    </button>
                  </>
                )}

                <div className="flex items-center gap-x-4 justify-self-end">
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator
                          .share({
                            title: `${phone.brand?.name || phone.simProvider?.name || phone.name} - ${formatPrice(phone?.price)} AZN`,
                            url: shareUrl,
                          })
                          .catch((error) => console.error("Error sharing:", error));
                      } else if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(shareUrl)
                          .then(() => alert(t("linkCopied")))
                          .catch((error) => console.error("Error copying link:", error));
                      } else {
                        prompt(t("copyLink"), shareUrl);
                      }
                    }}
                  >
                    <i className="fa-regular fa-share-from-square text-white text-lg"></i>
                  </button>

                  <button onClick={handleLike}>
                    {likedAds.some((ad) => ad.id === phone.id) ? (
                      <i className="fa-solid fa-heart text-primary text-xl"></i>
                    ) : (
                      <i className="fa-regular fa-heart text-white text-xl"></i>
                    )}
                  </button>
                </div>
              </div>
              { productCategory === 'sim' ? 
                <div className='w-full h-[500px] lg:w-[800px] lg:h-[700px] center'>
                  <img
                    src={phone.simProvider.imageUrl}
                    alt=""
                    className={`w-full lg:max-w-full max-h-full object-cover transition ${isZoomed ? 'scale-150' : 'scale-100'}`}
                    onDoubleClick={handleDoubleClick}
                  />
                </div>
                :
                <div className='w-full h-[500px] lg:w-[800px] lg:h-[700px] center relative overflow-hidden'>
                  {phone.imageUrls.map((imageUrl: string, index: number) => (
                    <img
                      key={index}
                      src={imageUrl}
                      alt=""
                      onDoubleClick={handleDoubleClick}
                      className={`w-full lg:max-w-full max-h-full object-cover absolute inset-0 m-auto transition-all duration-300 ${isZoomed ? 'scale-150' : 'scale-100'} ease-[cubic-bezier(0.4,0,0.2,1)] ${
                        index === currentImageIndex 
                          ? 'translate-x-0 opacity-100'
                          : slideDirection === 'left'
                            ? (index === (currentImageIndex + 1) % phone.imageUrls.length 
                                ? 'translate-x-full opacity-0' 
                                : '-translate-x-full opacity-0')
                            : (index === (currentImageIndex - 1 + phone.imageUrls.length) % phone.imageUrls.length 
                                ? '-translate-x-full opacity-0' 
                                : 'translate-x-full opacity-0')
                      }`}
                    />
                  ))}
                </div>
              }
              <div className="w-full text-white text-sm p-4 center-between">
                <div className='start-col'>
                  <h1 className='font-poppins font-semibold text-lg text-white'>{formatPrice(phone?.price)} AZN</h1>
                  <h1 className='font-poppins font-regular text-md text-white'>
                    {productCategory === 'phone' || productCategory === 'tablet'
                      ? `${phone?.brand?.name} ${phone?.model?.name}`
                      : productCategory === 'sim'
                      ? `${phone?.simProvider?.name} ${phone?.number}`
                      : productCategory === 'accessory'
                      ? phone?.name
                      : ''}
                  </h1>
                </div>
                <button onClick={handleCall} className='w-[48px] h-[48px] p-6 center bg-primary rounded-full font-poppins font-regular text-white text-sm'>
                  <i className="fa-solid fa-phone text-white text-lg"></i>
                </button>
              </div>
            </div>
          </div>
        }

        <div className='w-full bg-primary-bg lg:mt-0 lg:rounded-lg'>
          <div className='w-full bg-white p-4 lg:rounded-lg'>
            <h1 className='font-poppins font-semibold text-2xl lg:text-3xl text-brand-black'>{formatPrice(phone?.price)} AZN</h1>
            <h1 className='font-poppins font-regular text-2xl lg:text-2xl text-brand-black'>{phone?.brand?.name} {phone?.model?.name} {phone?.mainMemory?.capacity} {phone?.name} {phone?.simProvider?.name} {phone?.number}</h1>
            <h2 className='font-poppins font-regular text-lg lg:text-xl text-brand-black'>{phone?.user?.firstName} {phone?.user?.lastName}</h2>
          </div>
          {isSmallScreen && 
            <div className='w-full px-4 bg-white grid grid-cols-2 place-items-center'>
              <button className='w-[95%] px-4 py-3 bg-primary-bg rounded-[8px] justify-self-start center-between font-poppins font-regular text-lg'>
                {t("topUp")}
                <i className="fa-solid fa-arrow-up text-brand-green"></i>
              </button>
              <button className='w-[95%] px-4 py-3 bg-primary-bg rounded-[8px] justify-self-end center-between font-poppins font-regular text-lg'>
                {t("vip")}
                <i className="fa-solid fa-gem text-primary"></i>
              </button>
            </div>
          }
          <div className='w-full lg:mt-2 bg-white p-4 lg:rounded-lg'>
            {
              productCategory === "phone" || productCategory === "tablet" ?
              <>
                <TechDetailSection 
                  isButton={true} 
                  sectionHeader="Brand" 
                  sectionInfo={phone?.brand?.name} 
                  sectionId={phone?.brand?.id}
                  productCategory={productCategory}
                />
                <TechDetailSection 
                  isButton={true} 
                  sectionHeader="Model" 
                  sectionInfo={phone?.model?.name} 
                  sectionId={phone?.model?.id}
                  productCategory={productCategory}
                />
                <TechDetailSection isButton={false} sectionHeader='Color' sectionInfo={phone?.color} />
                <TechDetailSection isButton={false} sectionHeader='Storage / Memory' sectionInfo={`${phone?.mainMemory?.capacity} / ${phone?.ram?.capacity}`} />
                <TechDetailSection isButton={false} sectionHeader='SIM' sectionInfo={phone?.simType} />
                <TechDetailSection isButton={false} sectionHeader='Usage' sectionInfo={phone?.condition} />
                <TechDetailSection 
                  isButton={true} 
                  sectionHeader="City" 
                  sectionInfo={phone?.district?.name} 
                  sectionId={phone?.district?.id}
                  productCategory={productCategory}
                />
                <TechDetailSection isButton={false} sectionHeader='Date' sectionInfo={new Date(phone?.dateCreated).toLocaleDateString()} />
              </> 
              : productCategory === "sim" ?
              <>
                <TechDetailSection isButton={true} sectionHeader='SIM Provider' sectionInfo={phone?.simProvider?.name} productCategory='sim' sectionId={phone?.simProvider?.id} />
                <TechDetailSection isButton={false} sectionHeader='SIM' sectionInfo={phone?.number} />
                <TechDetailSection isButton={true} sectionHeader='City' sectionInfo={phone?.district?.name} productCategory='sim' sectionId={phone?.district?.id} />
                <TechDetailSection isButton={false} sectionHeader='Date' sectionInfo={new Date(phone?.dateCreated).toLocaleDateString()} />
              </>
              : productCategory === "accessory" ? 
              <>
                <TechDetailSection isButton={false} sectionHeader='Name' sectionInfo={phone?.name} />
                <TechDetailSection isButton={true} sectionHeader='City' sectionInfo={phone?.district?.name} productCategory='accessory' sectionId={phone?.district?.id} />
                <TechDetailSection isButton={false} sectionHeader='Date' sectionInfo={new Date(phone?.dateCreated).toLocaleDateString()} />
              </>
              : ""
            }
          </div>
          {!isSmallScreen && 
            <div className='w-full p-4 bg-white rounded-base grid grid-cols-2 place-items-center mt-2'>
              <button className='w-[95%] px-4 py-3 bg-primary-bg rounded-[8px] justify-self-start center-between font-poppins font-regular text-lg'>
                {t("topUp")}
                <i className="fa-solid fa-arrow-up text-brand-green"></i>
              </button>
              <button className='w-[95%] px-4 py-3 bg-primary-bg rounded-[8px] justify-self-end center-between font-poppins font-regular text-lg'>
                {t("vip")}
                <i className="fa-solid fa-gem text-primary"></i>
              </button>
            </div>
          }
        </div>
      </div>

      <div className='w-full lg:w-[1024px] max-w-4xl bg-white p-4 lg:rounded-lg'>
        {phone.comment}
      </div>

      <div className='w-full start gap-x-2 bg-white lg:w-[1024px] rounded-lg max-w-4xl'>
        {currentUserPhone === phone.user.phoneNumber && (
          <Link 
            to="/addAdvert"
            state={{
              editMode: true,
              productCategory: productCategory,
              advertData: {
                id: phone.id,
                brand: phone.brand?.id,
                model: phone.model?.id,
                color: phone?.color,
                mainMemory: {
                  id: phone?.mainMemory?.id,
                  type: phone?.mainMemory?.type,
                  capacity: phone?.mainMemory?.capacity
                },
                ram:  {
                  id: phone?.ram?.id,
                  type: phone?.ram?.type,
                  capacity: phone?.ram?.capacity
                },
                simType: phone?.simType,
                type: phone?.accessoryType,
                condition: phone?.condition,
                price: phone?.price,
                comment: phone?.comment,
                district: phone?.district?.id,
                imageUrls: phone?.imageUrls,
                simProvider: phone?.simProvider?.id,
                number: phone?.number,
                name: phone?.name,
                dateCreated: phone?.dateCreated
              }
            }} 
            className='p-4 bg-white start text-blue-600 underline'
          >
            {t("editAdvert")}
          </Link>
        )}

        {(currentUserPhone === '994103282119' || 
          currentUserPhone === '994553333633' ||
          currentUserPhone === phone.user.phoneNumber) && (
          <button onClick={handleBin} className='p-4 bg-white start font-poppins text-blue-600 underline'>
            {t("removeAdvert")}
          </button>
        )}

        <p className=" h-full font-poppins font-regular text-brand-gray text-[16px] p-4 bg-white start font-poppins text-blue-600 underline">
          {t('views')} {seenCount} 
        </p>

        {clickedBin && 
          <div className='w-full h-screen bg-black center bg-opacity-75 center-fixed z-50'>
            <div className='w-[300px] p-4 bg-white rounded-base mt-24 center-col gap-y-8 lg:w-[400px] lg:h-[400px] '>
              <h1 className='font-poppins font-semibold text-brand-black text-3xl'>{t("areYouSureDelete?")}</h1>
              <div className='w-full center-col'>
                <Button 
                  bgColor="primary" 
                  txtColor='white'  
                  onClick={deleteAdvert} 
                  btnTxt={t("yes")} 
                />
                <Button 
                  bgColor="whites" 
                  txtColor='primary'  
                  onClick={handleBin} 
                  btnTxt={t("no")} 
                />
              </div>
            </div>
          </div>
        }
      </div>

      <PhonePreviewCallBtn btnTxt="Call" sellerName={phone?.user?.firstName} sellerNum={phone?.user?.phoneNumber} />

      {isSmallScreen && 
        <div className='w-full px-4 py-2 bg-white center-between'> 
          <div className='center-start gap-x-4'>
            <i className="w-[36px] h-[36px] fa-solid fa-user bg-brand-gray rounded-full text-primary-shadow text-lg center"></i>
            <div className='start-col '>
              <p>{phone?.user?.firstName} {phone?.user?.lastName}</p> 
              <p>{phone?.user?.phoneNumber}</p> 
            </div>
          </div>  
          <button onClick={handleCall} className='font-poppins font-regulart text-blue-500 underline text-sm'>{t("Call")}</button>
        </div>
      }

      <div className="w-full lg:w-[1024px] bg-white start-col gap-y-2 p-4 pb-24 lg:pb-0 lg:bg-transparent lg:center lg:gap-y-8 lg:mt-24">
        <div className='w-full center-between p-2 '>
          <h1 className='font-poppins font-regulart text-brand-black text-sm lg:text-lg'>{t("similarAdverts")}:</h1>
          <Link
            to={
              productCategory === 'phone' ? '/' :
              productCategory === 'tablet' ? '/tablets' :
              productCategory === 'laptop' ? '/laptops' :
              productCategory === 'sim' ? '/simCards' :
              productCategory === 'accessory' ? '/accessories' :
              '/'
            }
            className="font-poppins font-regular text-blue-500 underline text-sm lg:text-lg"
          >
            {t('seeMore')}
          </Link>
        </div>
        <div className="flex gap-x-4 overflow-x-auto w-full lg:w-[90%] lg:overflow-visible lg:grid lg:grid-cols-4 lg:grid-rows-4 lg:gap-12 lg:justify-items-center">
          {productCategory === 'phone' ?  
            (phones && phones.length > 0 ? (
              phones.map((phone, index) => (
                <AdCard
                  productCategoryName="phone"
                  key={phone?.id || index}
                  id={phone?.id.toString()}
                  imageUrls={phone?.imageUrls}
                  price={phone?.price}
                  brand={phone?.brand?.name}
                  model={phone?.model?.name}
                  specs={`${phone?.ram?.capacity}/${phone?.mainMemory?.capacity}`}
                  condition={phone?.confdition}
                  city={phone?.district?.name}
                  published={new Date(phone?.dateCreated).toLocaleDateString()}
                  onClick={scrollToTop}
                />
              ))
            ) : t("noContent")) : 
          productCategory === 'tablet' ? 
            (tablets && tablets.length > 0 ? (
              tablets.map((tablet, index) => (
                <AdCard
                  productCategoryName="tablet"
                  key={tablet?.id || index}
                  id={tablet?.id?.toString()}
                  imageUrls={tablet?.imageUrls}
                  price={tablet?.price}
                  brand={tablet?.brand.name}
                  model={tablet?.model?.name}
                  specs={`${tablet?.ram?.capacity}/${tablet?.mainMemory?.capacity}`}
                  condition={tablet?.confdition}
                  city={tablet?.district?.name}
                  published={new Date(tablet?.dateCreated).toLocaleDateString()}
                  onClick={scrollToTop}
                />
              ))
            ) : t("noContent")) : 
          productCategory === 'laptop' ? 
            (laptops && laptops.length > 0 ? (
              laptops.map((laptop, index) => (
                <AdCard
                  productCategoryName="laptop"
                  key={laptop?.id || index}
                  id={laptop?.id?.toString()}
                  imageUrls={laptop?.imageUrls}
                  price={laptop?.price}
                  brand={laptop?.brand.name}
                  model={laptop?.model?.name}
                  specs={`${laptop?.ram?.capacity}/${laptop?.mainMemory?.capacity}`}
                  condition={laptop?.confdition}
                  city={laptop?.district?.name}
                  published={new Date(laptop?.dateCreated).toLocaleDateString()}
                  onClick={scrollToTop}
                />
              ))
            ) : t("noContent")) : 
          productCategory === 'sim' ? 
            (sims && sims.length > 0 ? (
              sims.map((sim, index) => (
                <AdCard
                  productCategoryName='sim'
                  key={sim?.id || index}
                  id={sim?.id}
                  imageUrls={sim?.simProvider?.imageUrl}
                  price={sim?.price}
                  brand={sim?.number} 
                  model={''}
                  specs={sim?.simProvider?.name}
                  condition={''}
                  city={sim?.district?.name}
                  published={new Date(sim?.dateCreated).toLocaleDateString()}
                  onClick={scrollToTop}
                />
              ))
            ) : t("noContent")) :
          productCategory === 'accessory' ? 
            (accs && accs.length > 0 ? (
              accs.map((acc, index) => (
                <AdCard
                  productCategoryName='accessory'
                  key={acc?.id || index}
                  id={acc?.id}
                  imageUrls={acc?.imageUrls}
                  price={acc?.price}
                  brand={acc?.name}
                  model={""}
                  specs={''}
                  condition={''}
                  city={acc?.district?.name}
                  published={new Date(acc.dateCreated).toLocaleDateString()}
                  onClick={scrollToTop}
                />
              ))
            ) : t("noContent")) :
          t("noContent")}
        </div>
      </div>

      <Footer/>
    </motion.div>
  );
};

export default PhonePreview;