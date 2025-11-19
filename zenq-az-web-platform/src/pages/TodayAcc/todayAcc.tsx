import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Banner from '../../components/banner';
import GoBackHeader from '../../components/goback-header';
import AdCard from '../../components/ad-card';

const TodayAdverts: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [todaysAccessories, setTodaysAccessories] = useState<any[]>([]);
  const [allAccessories, setAllAccessories] = useState<any[]>([]);
  const [nextCursorToday, setNextCursorToday] = useState<number | null>(null);
  const [nextCursorAll, setNextCursorAll] = useState<number | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasTodaysAccessories, setHasTodaysAccessories] = useState<boolean>(false);

  const { t } = useTranslation();
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchTodaysAccessories = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);

      const url = new URL("https://zenq.az:8081/api/v1/zeng/accessory/today");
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

      if (data.accessories && data.accessories.length > 0) {
        setHasTodaysAccessories(true);
        setTodaysAccessories((prev) => (cursor ? [...prev, ...data.accessories] : data.accessories));
      }
      setNextCursorToday(data.nextCursor || null);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, []);

  const fetchAllAccessories = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);

      const url = new URL("https://zenq.az:8081/api/v1/zeng/accessory");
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
      setAllAccessories((prev) => (cursor ? [...prev, ...data.accessories] : data.accessories));
      setNextCursorAll(data.nextCursor || null);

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
      await fetchTodaysAccessories(null);
      // Only fetch all accessories if there are no today's accessories
      if (!hasTodaysAccessories) {
        await fetchAllAccessories(null);
      }
    };
    fetchData();
  }, [fetchTodaysAccessories, fetchAllAccessories, hasTodaysAccessories]);

  // Infinite scroll for today's accessories
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursorToday !== null && !isFetchingMore && hasTodaysAccessories) {
          fetchTodaysAccessories(nextCursorToday);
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
  }, [nextCursorToday, isFetchingMore, fetchTodaysAccessories, hasTodaysAccessories]);

  // Infinite scroll for all accessories
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursorAll !== null && !isFetchingMore && !hasTodaysAccessories) {
          fetchAllAccessories(nextCursorAll);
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
  }, [nextCursorAll, isFetchingMore, fetchAllAccessories, hasTodaysAccessories]);

  // Combine accessories for rendering - today's accessories first, then all accessories
  const accessoriesToRender = hasTodaysAccessories ? todaysAccessories : allAccessories;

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
          ) : accessoriesToRender.length === 0 ? (
            <p>{t("noContent")}</p>
          ) : (
            <>
              {accessoriesToRender.map((accessory, index) => (
                <AdCard
                  productCategoryName='accessory'
                  key={accessory.id || index}
                  id={accessory.id}
                  imageUrls={accessory.imageUrls}
                  price={accessory.price}
                  brand={accessory.name}
                  model={''}
                  specs={''}
                  condition={''}
                  city={accessory.district?.name}
                  published={new Date(accessory.dateCreated).toLocaleDateString()}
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