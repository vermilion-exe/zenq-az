import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { setTotalPhoneAdverts } from '../../store/advertSlice';

import Banner from '../../components/banner';
import GoBackHeader from '../../components/goback-header';
import AdCard from '../../components/ad-card';

const TodayAdverts: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [todaysPhones, setTodaysPhones] = useState<any[]>([]);
  const [allPhones, setAllPhones] = useState<any[]>([]);
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [nextPage, setNextPage] = useState<number>(1);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasTodaysPhones, setHasTodaysPhones] = useState<boolean>(false);

  const dispatch = useDispatch();
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024); 
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchTodaysPhones = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);
  
      const url = new URL("https://zenq.az:8081/api/v1/zeng/phone/today");
      url.searchParams.append("limit", "10");
      
      if (cursor !== null) {
        url.searchParams.append("page", cursor.toString());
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
      console.log(data);

      if (data.phones && data.phones.length > 0) {
        setHasTodaysPhones(true);
        setTodaysPhones((prev) => (cursor ? [...prev, ...data.phones] : data.phones));
      }
      setNextPage(data.nextCursor || null);
  
      if (data.totalCount !== undefined) {
        dispatch(setTotalPhoneAdverts(data.totalCount));
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, [dispatch]);

  const fetchPhones = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);
  
      const url = new URL("https://zenq.az:8081/api/v1/zeng/phone");
      url.searchParams.append("limit", "10");
      
      if (cursor !== null) {
        url.searchParams.append("page", cursor.toString());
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
      setAllPhones((prev) => (cursor ? [...prev, ...data.phones] : data.phones));
      setNextCursor(data.nextCursor || null);
  
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, []);

  // Initial data fetch
  useEffect(() => {
    const fetchData = async () => {
      await fetchTodaysPhones(null);
      // Only fetch all phones if there are no today's phones
      if (!hasTodaysPhones) {
        await fetchPhones(null);
      }
    };
    fetchData();
  }, [fetchTodaysPhones, fetchPhones, hasTodaysPhones]);

  // Infinite scroll for today's phones
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextPage !== null && !isFetchingMore && hasTodaysPhones) {
          fetchTodaysPhones(nextPage);
        }
      },
      { root: null, rootMargin: "0px", threshold: 1.0 }
    );
 
    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }
 
    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [nextPage, isFetchingMore, fetchTodaysPhones, hasTodaysPhones]);

  // Infinite scroll for all phones
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursor !== null && !isFetchingMore && !hasTodaysPhones) {
          fetchPhones(nextCursor);
        }
      },
      { root: null, rootMargin: "0px", threshold: 1.0 }
    );
   
    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }
   
    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [nextCursor, isFetchingMore, fetchPhones, hasTodaysPhones]);

  // Combine phones for rendering - today's phones first, then all phones
  const phonesToRender = hasTodaysPhones ? todaysPhones : allPhones;

  return (
    <div>
      {isSmallScreen ? (
        <GoBackHeader pageHeader='todayAdverts' displayBtn={false} btnTxt='' />
      ) : (
        <Banner />
      )}
      <div className='w-full center-col gap-y-8 mt-16 mb-32 lg:mt-40'>
        <div className="w-[90%] lg:w-[1024px] grid grid-cols-2 grid-rows-auto justify-items-center gap-4 lg:gap-12 sm:grid-cols-3 md:grid-cols-4">
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className='text-primary'>{error}</p>
          ) : 
          (
            <>
              {phonesToRender.map((phone, index) => (
                <AdCard
                  productCategoryName='phone'
                  key={phone.id || index}
                  id={phone.id}
                  imageUrls={phone.imageUrls}
                  price={phone.price}
                  brand={phone.brand.name}
                  model={phone.model.name}
                  specs={`${phone.ram.capacity}/${phone.mainMemory.capacity}`}
                  condition={phone.condition}
                  city={phone.district?.name}
                  published={new Date(phone.dateCreated).toLocaleDateString()}
                  onClick={() => {}}
                />
              ))}
              <div ref={sentinelRef} style={{ height: "10px" }}></div>
              {isFetchingMore && <p>Loading more...</p>}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodayAdverts;