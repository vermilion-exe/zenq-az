import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Banner from '../../components/banner';
import GoBackHeader from '../../components/goback-header';
import AdCard from '../../components/ad-card';

const TodayAdverts: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [todaysTablets, setTodaysTablets] = useState<any[]>([]);
  const [allTablets, setAllTablets] = useState<any[]>([]);
  const [nextCursorToday, setNextCursorToday] = useState<number | null>(null);
  const [nextCursorAll, setNextCursorAll] = useState<number | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasTodaysTablets, setHasTodaysTablets] = useState<boolean>(false);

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

  const fetchTodaysTablets = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);

      const url = new URL("https://zenq.az:8081/api/v1/zeng/tablet/today");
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

      if (data.tablets && data.tablets.length > 0) {
        setHasTodaysTablets(true);
        setTodaysTablets((prev) => (cursor ? [...prev, ...data.tablets] : data.tablets));
      }
      setNextCursorToday(data.nextCursor || null);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, []);

  const fetchAllTablets = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);

      const url = new URL("https://zenq.az:8081/api/v1/zeng/tablet");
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
      setAllTablets((prev) => (cursor ? [...prev, ...data.tablets] : data.tablets));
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
      await fetchTodaysTablets(null);
      // Only fetch all tablets if there are no today's tablets
      if (!hasTodaysTablets) {
        await fetchAllTablets(null);
      }
    };
    fetchData();
  }, [fetchTodaysTablets, fetchAllTablets, hasTodaysTablets]);

  // Infinite scroll for today's tablets
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursorToday !== null && !isFetchingMore && hasTodaysTablets) {
          fetchTodaysTablets(nextCursorToday);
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
  }, [nextCursorToday, isFetchingMore, fetchTodaysTablets, hasTodaysTablets]);

  // Infinite scroll for all tablets
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursorAll !== null && !isFetchingMore && !hasTodaysTablets) {
          fetchAllTablets(nextCursorAll);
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
  }, [nextCursorAll, isFetchingMore, fetchAllTablets, hasTodaysTablets]);

  // Combine tablets for rendering - today's tablets first, then all tablets
  const tabletsToRender = hasTodaysTablets ? todaysTablets : allTablets;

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
          ) : tabletsToRender.length === 0 ? (
            <p>{t("noContent")}</p>
          ) : (
            <>
              {tabletsToRender.map((tablet, index) => (
                <AdCard
                  productCategoryName='tablet'
                  key={tablet.id || index}
                  id={tablet.id}
                  imageUrls={tablet.imageUrls}
                  price={tablet.price}
                  brand={tablet.brand.name}
                  model={tablet.model.name}
                  specs={`${tablet.ram.capacity}/${tablet.mainMemory.capacity}`}
                  condition={tablet.condition}
                  city={tablet.district?.name}
                  published={new Date(tablet.dateCreated).toLocaleDateString()}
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