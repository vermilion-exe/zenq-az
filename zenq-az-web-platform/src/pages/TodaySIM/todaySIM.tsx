import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Banner from '../../components/banner';
import GoBackHeader from '../../components/goback-header';
import AdCard from '../../components/ad-card';

const TodayAdverts: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [todaysSims, setTodaysSims] = useState<any[]>([]);
  const [allSims, setAllSims] = useState<any[]>([]);
  const [nextCursorToday, setNextCursorToday] = useState<number | null>(null);
  const [nextCursorAll, setNextCursorAll] = useState<number | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [hasTodaysSims, setHasTodaysSims] = useState<boolean>(false);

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

  const fetchTodaysSims = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);

      const url = new URL("https://zenq.az:8081/api/v1/zeng/sim/today");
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

      if (data.sims && data.sims.length > 0) {
        setHasTodaysSims(true);
        setTodaysSims((prev) => (cursor ? [...prev, ...data.sims] : data.sims));
      }
      setNextCursorToday(data.nextCursor || null);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  }, []);

  const fetchAllSims = useCallback(async (cursor: number | null = null) => {
    try {
      setIsFetchingMore(true);

      const url = new URL("https://zenq.az:8081/api/v1/zeng/sim");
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
      setAllSims((prev) => (cursor ? [...prev, ...data.sims] : data.sims));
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
      await fetchTodaysSims(null);
      // Only fetch all SIMs if there are no today's SIMs
      if (!hasTodaysSims) {
        await fetchAllSims(null);
      }
    };
    fetchData();
  }, [fetchTodaysSims, fetchAllSims, hasTodaysSims]);

  // Infinite scroll for today's SIMs
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursorToday !== null && !isFetchingMore && hasTodaysSims) {
          fetchTodaysSims(nextCursorToday);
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
  }, [nextCursorToday, isFetchingMore, fetchTodaysSims, hasTodaysSims]);

  // Infinite scroll for all SIMs
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursorAll !== null && !isFetchingMore && !hasTodaysSims) {
          fetchAllSims(nextCursorAll);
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
  }, [nextCursorAll, isFetchingMore, fetchAllSims, hasTodaysSims]);

  // Combine SIMs for rendering - today's SIMs first, then all SIMs
  const simsToRender = hasTodaysSims ? todaysSims : allSims;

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
          ) : simsToRender.length === 0 ? (
            <p>{t("noContent")}</p>
          ) : (
            <>
              {simsToRender.map((sim, index) => (
                <AdCard
                  productCategoryName='sim'
                  key={sim.id || index}
                  id={sim.id}
                  imageUrls={sim?.simProvider?.imageUrl}
                  price={sim.price}
                  brand={sim.simProvider.name}
                  model={sim.number}
                  specs={""}
                  condition=""
                  city={sim.district?.name}
                  published={new Date(sim.dateCreated).toLocaleDateString()}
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