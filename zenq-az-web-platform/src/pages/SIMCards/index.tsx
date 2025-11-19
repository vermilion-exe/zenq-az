import React, {useState, useEffect, useRef, useCallback} from 'react';
import { useTranslation } from 'react-i18next';

import GoBackHeader from '../../components/goback-header';
import Banner from '../../components/banner';
import AdCard from '../../components/ad-card';
import FilterInputToggleBtn from '../../components/LaptopScreenComponents/FilterInputButtons/FilterInputToggleBtn';
import Footer from '../../components/footer';
import NoContentCard from '../../components/no-content-card';

const SIMCards:React.FC = () => {

    const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
    const [openCardIndex, setOpenCardIndex] = useState<number | null>(null);
    const [clearFilters, setClearFilters] = useState<boolean>(false);
    const [districts, setDistricts] = useState<{ id: number; name: string }[]>([]);
    const [providers, setProviders] = useState<{ id: number; name: string }[]>([]);
    const [sorts, setSorts] = useState<{ id: number; name: string, type: string }[]>([]);
    const [sim, setSIM] = useState<any[]>([]);
    const [selectedSort, setSelectedSort] = useState<string | null>('DATE_DESC');
    const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
    const [selectedProviders, setSelectedProviders] = useState<number | null>(null);
    const [searchResult, setSearchResult] = useState<string>('');
    const [nextCursor, setNextCursor] = useState<number | null>(null);
    const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [isSortCardOpen, setisSortCardOpen] = useState<boolean>(false);

    const sentinelRef = useRef<HTMLDivElement | null>(null);

    const {t} = useTranslation();



    const handleCardToggle = (index: number) => {
        setOpenCardIndex(openCardIndex === index ? null : index);
      };

    const handleResize = () => {
        setIsSmallScreen(window.innerWidth < 1024); 
    };

    useEffect(() => {
        handleResize();

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const fetchDistricts = async () => {
            try {
            const response = await fetch("https://zenq.az:8081/api/v1/zeng/district");
            const data = await response.json();
            setDistricts(data);
            } catch (error) {
            console.error("Failed to fetch districts:", error);
            }
        };
    
        const fetchProviders = async () => {
            try {
            const response = await fetch("https://zenq.az:8081/api/v1/zeng/sim/providers");
            const data = await response.json();
            setProviders(data);
            } catch (error) {
            console.error("Failed to fetch brands:", error);
            }
        };
    
        const fetchSorts = async () => {
            try {
            const response = await fetch("https://zenq.az:8081/api/v1/zeng/sort");
            const data = await response.json();
            console.log("Sort options:", data);
            setSorts(data);
            } catch (error) {
            console.error("Failed to fetch sorts:", error);
            }
        };
    
        fetchDistricts();
        fetchProviders();
        fetchSorts();
        }, []);

    const fetchSIMCards = useCallback ( async (
      cursor: number | null = null, 
      sortByType: string | null = null,
      providerId: number | null = null, 
      districtId: number | null = null, 
      searchQuery: string | null = null
    ) => {
      try {
        setIsFetchingMore(true);
    
        const url = new URL("https://zenq.az:8081/api/v1/zeng/sim");
        url.searchParams.append("limit", "10");
        
        if (cursor !== null) {
          url.searchParams.append("page", cursor.toString());
        }

        if (sortByType) {
          url.searchParams.append("sortByType", sortByType);  
        }

        if (providerId) {
          url.searchParams.append("providerId", providerId.toString());
        }

        if (districtId) {
          url.searchParams.append("districtId", districtId.toString());
        }
        
        if (searchQuery) {
          url.searchParams.append("searchQuery", searchQuery);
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
        console.log(data)
        setSIM((prev) => (cursor ? [...prev, ...data.sims] : data.sims));
        setNextCursor(data.nextCursor || null); 
    
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
        setIsFetchingMore(false);
      }
    } ,[]);
    
    useEffect(() => {
        fetchSIMCards(null, selectedSort, selectedProviders, selectedDistrict, searchResult);
      }, [selectedSort, selectedProviders, selectedDistrict, searchResult]);

    useEffect(() => {
          const observer = new IntersectionObserver(
            (entries) => {
              if (entries[0].isIntersecting && nextCursor !== null && !isFetchingMore) {
                fetchSIMCards(nextCursor, selectedSort, selectedProviders, selectedDistrict,  searchResult);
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
        }, [nextCursor, isFetchingMore, selectedSort, selectedProviders, selectedDistrict, searchResult, fetchSIMCards]);

    const handleDistrictSelection = (district: { id: number; name: string }) => {
      setSelectedDistrict(district.id);
    };

    const handleProviderSelection = (provider: { id: number; name: string }) => {
      setSelectedProviders(provider.id);
    };

    const handleSortSelection = (sort: { type: string }) => {
      setSelectedSort(sort.type);
    };

    const clearFiltersHandler = () => {
        setSelectedDistrict(null);
        setSelectedProviders(null);
        setSelectedSort("DATE_DESC");
        setSearchResult('');
        setClearFilters(true);
        
        fetchSIMCards(null, "DATE_DESC", null, null, '');
    };
  
    useEffect(() => {
      if (clearFilters) {
        setClearFilters(false);
      }
    }, [clearFilters]);

    const handleSortCard = () => {
      setisSortCardOpen(!isSortCardOpen);
    }
    


  return (
    <div className='center-col lg:mt-28'>
        {isSmallScreen ? (
            <GoBackHeader pageHeader='SIM Cards' displayBtn={false} btnTxt=''/>
    ) : (
            <Banner />
        )}
        <div className='w-[90%] h-screen center-start-col gap-y-8 mt-16 mb-64 lg:w-[1024px] lg:mt-8'>
          <div className='w-full lg:w-[90%] center-col gap-y-2 lg:grid lg:grid-cols-4 lg:grid-rows-1 lg:justify-items-start lg:gap-8'>
            {[
              { btnTxt: "providers",  btnIcon: "sim-card", data: providers, labelKey: "name", onItemClick: handleProviderSelection},
              { btnTxt: "cities",  btnIcon: "city", data: districts, labelKey: "name", onItemClick: handleDistrictSelection },
            ].map((filter, index) => (
                <FilterInputToggleBtn
                  key={index}
                  btnTxt={filter.btnTxt}
                  btnIcon={filter.btnIcon}
                  data={filter.data}
                  labelKey={filter.labelKey}
                  isOpen={openCardIndex === index}
                  onToggle={() => handleCardToggle(index)}
                  onItemClick={filter.onItemClick || (() => {})}
                  onSort={() => {}}
                  clearFilters={clearFilters}
                />
            ))}
          </div>
          <div className='w-[90%] center-between relative'>
            <button
              onClick={handleSortCard}
              className="bg-white center-start gap-x-2 font-popins font-regular text-xs lg:text-base text-brand-black px-4 py-4 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
            >
              <i className="fa-solid fa-arrow-up-short-wide text-primary"></i>
              {selectedSort && selectedSort !== "DATE_DESC"
                ? t(sorts.find(sort => sort.type === selectedSort)?.name || "sortBy")
                : t("sortBy")}
            </button>
            {isSortCardOpen &&
              <div className='w-full h-1/2 px-4 py-6 bg-white rounded-t-base fixed bottom-0 left-0 z-50 start-col gap-y-4 lg:w-[200px] lg:h-fit lg:absolute lg:top-14'>
                {isSmallScreen && 
                  <div className='w-full center-between'>
                    <h3 className='font-poppins font-semibold text-brand-black text-md'>{t("sortBy")}</h3>
                    <button 
                      onClick={handleSortCard}
                      className='text-brand-gray'
                    >
                      <i className="fa-solid fa-xmark text-lg"></i>
                    </button>
                  </div>}
                
                <div className='w-full center-col gap-y-2'>
                  {sorts.map((sort) => (
                    <button
                      key={sort.id}
                      className={`w-full text-start font-poppins font-regular p-2 rounded ${
                        selectedSort === sort.type ? 'bg-primary text-white' : 'text-brand-black'
                      }`}
                      onClick={() => {
                        handleSortSelection(sort);
                        handleSortCard(); 
                      }}
                    >
                      {t(sort.name)}
                    </button>
                  ))}
                </div>
              </div>
            }

            <button
              onClick={clearFiltersHandler}
              className="  bg-white center-start gap-x-2 font-popins font-regular text-xs lg:text-base text-brand-black px-4 py-4 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
            >
              <i className="fa-solid text-primary fa-arrows-rotate"></i>
              {t("clearFilters")}
            </button>
          </div>
          <div className={`w-[90%]  ${sim.length === 0 ? "center" : "grid grid-cols-2 grid-rows-auto justify-items-center gap-12"} lg:gap-12 sm:grid-cols-3 md:grid-cols-4`}>
            {loading ? (
              <p>Loading...</p>
            ) : error ? (
              <p className='text-primary'>{error}</p>
            ) : !Array.isArray(sim) ? (
              <NoContentCard/>
            ) : (
              <>
              {sim && sim.length > 0 ? ( 
                sim.map((sim, index) => ( 
                  <AdCard
                    productCategoryName='sim'
                    key={sim.id || index}
                    id={sim.id}
                    imageUrls={sim.simProvider.imageUrl}
                    price={sim.price}
                    brand={sim.number} 
                    model={''}
                    specs={sim.simProvider.name}
                    condition={''}
                    city={sim.district?.name}
                    published={new Date(sim.dateCreated).toLocaleDateString()}
                    onClick={() => {}}
                  />
                ))
              ) : (
                <NoContentCard/>
            )}
              <div ref={sentinelRef} style={{ height: "10px" }}></div>
              {isFetchingMore && <p>Loading more...</p>}
              </>)}
          </div>
        </div>
        <Footer/>
    </div>
  )
}

export default SIMCards;