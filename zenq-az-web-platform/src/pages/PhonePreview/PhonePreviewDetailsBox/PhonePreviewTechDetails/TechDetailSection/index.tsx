import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import AdCard from '../../../../../components/ad-card';
import NoContentCard from '../../../../../components/no-content-card';
import GoBackHeader from '../../../../../components/goback-header';
import Banner from '../../../../../components/banner';

interface TechDetailsProps {
  sectionHeader: string;
  sectionInfo: string;
  isButton: boolean;
  sectionId?: number | string;
  productCategory?: string;
}

const TechDetailSection: React.FC<TechDetailsProps> = ({ 
  sectionHeader, 
  sectionInfo, 
  isButton,
  sectionId,
  productCategory = 'phone'
}) => {
  const { t } = useTranslation();
  const [showButton, setShowButton] = useState(isButton);
  const [isClicked, setIsClicked] = useState<boolean>(false);
  const [items, setItems] = useState<any[]>([]); // Changed from phones to more generic items
  const [selectedFilter, setSelectedFilter] = useState<{
    type: 'brand' | 'model' | 'district' | 'providerId' | null;
    id: number | null;
  }>({ type: null, id: null });
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  
  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  
  useEffect(() => {
    setShowButton(isButton);
  }, [isButton]);

  const handleClick = () => {
    // Reset filter first
    setSelectedFilter({ type: null, id: null });
    
    // Determine filter type based on section header
    const filterType = sectionHeader.toLowerCase().includes('brand') ? 'brand' :
                      sectionHeader.toLowerCase().includes('model') ? 'model' :
                      sectionHeader.toLowerCase().includes('city') ? 'district' :
                      sectionHeader.toLowerCase().includes('sim provider') ? 'providerId' : null;

    if (filterType && sectionId) {
      setSelectedFilter({
        type: filterType,
        id: Number(sectionId)
      });
    }
    
    setIsClicked(!isClicked);
  };

  const getApiEndpoint = () => {
    switch(productCategory) {
      case 'phone': return 'https://zenq.az:8081/api/v1/zeng/phone';
      case 'tablet': return 'https://zenq.az:8081/api/v1/zeng/tablet';
      case 'sim': return 'https://zenq.az:8081/api/v1/zeng/sim';
      case 'accessory': return 'https://zenq.az:8081/api/v1/zeng/accessory';
      default: return 'https://zenq.az:8081/api/v1/zeng/tablet';
    }
  };

  
  const fetchItems = useCallback(async (
    cursor: number | null = null,  
  ) => {
    try {
      setIsFetchingMore(true);
  
      const url = new URL(getApiEndpoint());
      url.searchParams.append("limit", "10");
      
      if (cursor !== null) {
        url.searchParams.append("page", cursor.toString());
      }
  
      // Apply filters based on selected filter type
      if (selectedFilter.type && selectedFilter.id !== null) {
        switch(selectedFilter.type) {
          case 'brand':
            url.searchParams.append("brandIds", selectedFilter.id.toString());
            break;
          case 'model':
            url.searchParams.append("modelIds", selectedFilter.id.toString());
            break;
          case 'district':
            url.searchParams.append("districtId", selectedFilter.id.toString());
            break;
          case 'providerId':
            url.searchParams.append("providerId", selectedFilter.id.toString());
            break;
          default:
            break;
        }
      }

      const response = await fetch(url.toString(), {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.status}`);
      }
  
      const data = await response.json();
      // Handle different response structures based on product category
      const itemsData = data.phones || data.tablets || data.sims || data.accessories || [];
      setItems((prev) => (cursor ? [...prev, ...itemsData] : itemsData));
      setNextCursor(data.nextCursor || null);
  
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, [selectedFilter, productCategory]);
  
  useEffect(() => {
    if (isClicked) {
      fetchItems(null);
    }
  }, [isClicked, fetchItems]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursor !== null && !isFetchingMore) {
          fetchItems(nextCursor);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 1.0,
      }
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [nextCursor, isFetchingMore, fetchItems]);

  const getCardProps = (item: any) => {
    switch(productCategory) {
      case 'phone':
      case 'tablet':
        return {
          brand: item.brand?.name,
          model: item.model?.name,
          specs: `${item.ram?.capacity}/${item.mainMemory?.capacity}`,
          condition: item.condition
        };
      case 'sim':
        return {
          brand: item.number,
          model: '',
          specs: item.simProvider?.name,
          condition: ''
        };
      case 'accessory':
        return {
          brand: item.name,
          model: '',
          specs: '',
          condition: ''
        };
      default:
        return {
          brand: '',
          model: '',
          specs: '',
          condition: ''
        };
    }
  };

  return (
    <div className='w-full grid grid-cols-2 align-items-start'>
      <h1 className='font-poppins font-regular text-[14px] text-brand-gray'>{t(sectionHeader)}:</h1>
      {showButton ? (
        <>
          <button onClick={handleClick} className='font-poppins font-light text-[14px] text-blue-500 text-start'>{t(sectionInfo)}</button>
          {isClicked &&
            <div className='w-full h-screen center bg-white fixed top-0 left-0 z-50'>
              {isSmallScreen ? (
                <GoBackHeader 
                  pageHeader={sectionHeader.toLowerCase()} 
                  displayBtn={false} 
                  btnTxt=''
                />
              ) : (
                <Banner />
              )}
              <div className={`w-[90%] lg:w-[1024px] h-full overflow-y-scroll ${items.length === 0 ? "center" : "grid grid-cols-2 grid-rows-auto justify-items-center gap-4"} lg:gap-12 sm:grid-cols-3 md:grid-cols-4 lg:mt-80 mt-4 pt-16 pb-48`}>
                {loading ? (
                  <p>Loading...</p>
                ) : error ? (
                  <p className='text-primary'>{error}</p>
                ) : items.length === 0 ? (
                  <NoContentCard/>
                ) : (
                  <>
                    {items.map((item, index) => {
                      const cardProps = getCardProps(item);
                      return (
                        <AdCard
                          productCategoryName={productCategory}
                          key={item.id || index}
                          id={item.id}
                          imageUrls={item.imageUrls || [item.simProvider?.imageUrl]}
                          price={item.price}
                          brand={cardProps.brand}
                          model={cardProps.model}
                          specs={cardProps.specs}
                          condition={cardProps.condition}
                          city={item.district?.name}
                          published={new Date(item.dateCreated).toLocaleDateString()}
                          onClick={() => setIsClicked(false)}
                        />
                      );
                    })}
                    <div ref={sentinelRef} style={{ height: "10px" }}></div>
                    {isFetchingMore && <p>Loading more...</p>}
                  </>
                )}
              </div>
            </div>
          }
        </>
      ) : (
        <h1 className='font-poppins font-light text-[14px] text-brand-black text-start'>{t(sectionInfo)}</h1>
      )}
    </div>
  );
};

export default TechDetailSection;