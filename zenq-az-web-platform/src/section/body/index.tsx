import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

import AdCard from '../../components/ad-card';
import CategoryButton from '../../components/category-button';
import FilterInputToggleBtn from '../../components/LaptopScreenComponents/FilterInputButtons/FilterInputToggleBtn';

import phoneİmg from '../../assets/images/phone.png'
import tablateImg from '../../assets/images/tablet.png';
import laptopImg from '../../assets/images/laptop.png'
import simCardImg from '../../assets/images/sim-card-img.png';
import accImg from '../../assets/images/headphones.png';
import servicesImg from '../../assets/images/tools.png';
import NoContentCard from '../../components/no-content-card';

const Body: React.FC = () => {

  const [openCardIndex, setOpenCardIndex] = useState<number | null>(null);
  const [clearFilters, setClearFilters] = useState<boolean>(false);
  const [districts, setDistricts] = useState<{ id: number; name: string }[]>([]);
  const [brands, setBrands] = useState<{ id: number; name: string, logoUrl: string }[]>([]);
  const [models, setModels] = useState<{ id: number; name: string }[]>([]);
  const [sorts, setSorts] = useState<{ id: number; name: string, type: string }[]>([]);
  const [phones, setPhones] = useState<any[]>([]);
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState<number | null>(null);
  const [selectedSort, setSelectedSort] = useState<string | null>('DATE_DESC');
  const [searchResult, setSearchResult] = useState<string>('');
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFilterCardOpen, setisFilterCardOpen] = useState<boolean>(false);
  const [isSortCardOpen, setisSortCardOpen] = useState<boolean>(false);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const totalPhoneAdverts = useSelector((state: RootState) => state.adverts.totalPhoneAdverts);
  
  const {t} = useTranslation();

  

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

    const fetchBrands = async () => {
      try {
        const response = await fetch("https://zenq.az:8081/api/v1/zeng/brand/phone");
        const data = await response.json();
        setBrands(data);
      } catch (error) {
        console.error("Failed to fetch brands:", error);
      }
    };

    const fetchSorts = async () => {
      try {
        const response = await fetch("https://zenq.az:8081/api/v1/zeng/sort");
        const data = await response.json();
        console.log("Fetched sorts:", data);
        setSorts(data);
      } catch (error) {
        console.error("Failed to fetch sorts:", error);
      }
    };

    fetchDistricts();
    fetchBrands();
    fetchSorts();
  }, []);

  useEffect(() => {
    if (selectedBrand === null) {
      setModels([]);
      return;
    }

    const fetchModels = async () => {
      try {
        const response = await fetch(`https://zenq.az:8081/api/v1/zeng/model/${selectedBrand}`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setModels(data);
      } catch (error) {
        console.error("Failed to fetch models:", error);
      }
    };

    fetchModels();
  }, [selectedBrand]);

  const fetchPhones = useCallback (async (
    cursor: number | null = null,  
    sortByType: string | null = null,
    brandIds: number | null = null,
    modelIds: number | null = null,
    districtId: number | null = null,
    searchQuery: string | null = null,
  ) => {
    try {
      setIsFetchingMore(true);
  
      const url = new URL("https://zenq.az:8081/api/v1/zeng/phone");
      url.searchParams.append("limit", "10");
      
      if (cursor !== null) {
        url.searchParams.append("page", cursor.toString());
      }
  
      if (sortByType) {
        url.searchParams.append("sortByType", sortByType);
      }

      if (brandIds) {
        url.searchParams.append("brandIds", brandIds.toString());
      }

      if (modelIds) {
        url.searchParams.append("modelIds", modelIds.toString());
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
      setPhones((prev) => (cursor ? [...prev, ...data.phones] : data.phones));
      setNextCursor(data.nextCursor || null);
  
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
      setIsFetchingMore(false);
    }
  } ,[]);
  
  useEffect(() => {
    fetchPhones(null, selectedSort, selectedBrand, selectedModel, selectedDistrict, searchResult);
  }, [selectedSort, selectedBrand, selectedModel, selectedDistrict, searchResult]);

 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && nextCursor !== null && !isFetchingMore) {
          fetchPhones(nextCursor, selectedSort, selectedBrand, selectedModel, selectedDistrict, searchResult);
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
  }, [nextCursor, isFetchingMore, selectedSort, selectedBrand, selectedModel, selectedDistrict, searchResult, fetchPhones]);

  const handleCardToggle = (index: number) => {
    setOpenCardIndex(openCardIndex === index ? null : index);
  };

  const handleDistrictSelection = (district: { id: number; name: string }) => {
    setSelectedDistrict(district.id);
  };

  const handleBrandSelection = (brand: { id: number; name: string }) => {
    setSelectedBrand(brand.id);
  };

  const handleModelSelection = (model: { id: number; name: string }) => {
    setSelectedModel(model.id);
  };

  const handleSortSelection = (sort: { type: string }) => {
    setSelectedSort(sort.type);
  };

  const clearFiltersHandler = () => {
    setSelectedDistrict(null);
    setSelectedBrand(null);
    setSelectedModel(null);
    setSelectedSort("DATE_DESC");
    setSearchResult('');
    setClearFilters(true);
    
    // Fetch phones with cleared filters
    fetchPhones(null, "DATE_DESC", null, null, null, '');
  };

  useEffect(() => {
    if (clearFilters) {
      setClearFilters(false);
    }
  }, [clearFilters]);

  const handleFilterCard = () => {
    setisFilterCardOpen(!isFilterCardOpen);
  }

  const getSelectedBrandName = () => {
    if (selectedBrand) {
      const brand = brands.find(b => b.id === selectedBrand);
      return brand ? brand.name : t("allBrands");
    }
    return t("allBrands");
  };

  const handleSortCard = () => {
    setisSortCardOpen(!isSortCardOpen);
  }

  const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 1024); // Tailwind lg breakpoint is 1024px
    };
  
  useEffect(() => {
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (
    <div className="w-full flex flex-col items-center justify-center gap-y-8 mt-16 mb-32">


      <div className="w-[90%] grid grid-cols-3 grid-rows-2 gap-2 lg:hidden">
        <CategoryButton  btnImg={phoneİmg}  btnCount='' topPx='1'  goTo="todayAdverts" btnTxt="todayAdverts" sendTo={{ productCategory: 'phone' }} />
        <CategoryButton  btnImg={tablateImg}  btnCount='' topPx=''  goTo="tablets" btnTxt="tablets" sendTo={''}  />
        <CategoryButton  btnImg={laptopImg}  btnCount='' topPx=''  goTo="laptops" btnTxt="laptops" sendTo={''}   />
        <CategoryButton  btnImg={simCardImg}  btnCount='' topPx=''  goTo="simCards" btnTxt="simCards" sendTo={''}   />
        <CategoryButton  btnImg={accImg}  btnCount='' topPx='1'  goTo="accessories" btnTxt="accessories"  sendTo={''}/>
        <CategoryButton  btnImg={servicesImg}  btnCount='' topPx='2'  goTo="shopsServices" btnTxt="shopsServices"  sendTo={''}/>
      </div>

       {!isSmallScreen &&
        <Link to={'/todayAdverts'} state={{ productCategory: 'phone' }} className='w-full lg:w-[90%] h-catbtn bg-white rounded-base center-between p-4 hidden lg:flex'>
          <p className='font-poppins font-regular text-xs lg:text-sm text-brand-black'>{t("todayAdverts")}: {totalPhoneAdverts}</p>
          <i className="fa-solid fa-chevron-right text-base text-brand-gray"></i>
        </Link>}

      <div className="w-[90%] center-col gap-y-2 lg:grid lg:grid-cols-3 lg:justify-items-start lg:gap-8">
        {isSmallScreen
          ?
           [
              { 
                btnTxt: "brands", 
                btnIcon: "mobile-screen-button", 
                data: brands, 
                labelKey: "name", 
                onItemClick: handleBrandSelection,
                getLogoUrl: (item: any) => item.logoUrl 
              }
            ].map((filter, index) => (
              <FilterInputToggleBtn
                key={index}
                btnTxt={filter.btnTxt}
                btnIcon={filter.btnIcon}
                getLogoUrl={filter.getLogoUrl}
                data={filter.data}
                labelKey={filter.labelKey}
                isOpen={openCardIndex === index}
                onToggle={() => handleCardToggle(index)}
                onItemClick={filter.onItemClick || (() => {})}
                onSort={() => {}}
                clearFilters={clearFilters}
              />
            ))
          : [
              { 
                btnTxt: "brands", 
                btnIcon: "mobile-screen-button", 
                data: brands, 
                labelKey: "name", 
                onItemClick: handleBrandSelection,
                getLogoUrl: (item: any) => item.logoUrl 
              },
              { 
                btnTxt: "models", 
                btnIcon: "mobile-screen-button", 
                data: [...new Set(models.map((model: any) => model.name))]
                .map(name => models.find((model: any) => model.name === name))
                .filter((model): model is any => model !== undefined)
                .sort((a, b) => a.name.localeCompare(b.name)),                
                labelKey: "name", 
                onItemClick: handleModelSelection 
              },
              { 
                btnTxt: "cities", 
                btnIcon: "city", 
                data: [...districts].sort((a, b) => a.name.localeCompare(b.name)),
                labelKey: "name", 
                onItemClick: handleDistrictSelection 
              },
            ].map((filter, index) => (
              <FilterInputToggleBtn
                key={index}
                btnTxt={filter.btnTxt}
                btnIcon={filter.btnIcon}
                getLogoUrl={filter.getLogoUrl}
                data={filter.data}
                labelKey={filter.labelKey}
                isOpen={openCardIndex === index}
                onToggle={() => handleCardToggle(index)}
                onItemClick={filter.onItemClick || (() => {})}
                onSort={() => {}}
                clearFilters={clearFilters}
              />
            ))
        }
        {isSmallScreen &&
          <button onClick={handleFilterCard} className='w-full h-catbtn lg:h-[60px] bg-white rounded-base center-between p-4 outline-none'>
            <div className='center gap-x-4'>
              <i className="w-[18px] h-full center fa-solid fa-sliders rotate-[90deg] text-primary"></i>
              <p className='font-poppins font-regular text-brand-black text-xs lg:text-base'>
                {t("filters")}
              </p>
            </div>
          </button>
        }
        {isFilterCardOpen &&
          <div className="w-full h-screen p-4  fixed top-0 left-0 bg-white z-50 center-start-col gap-y-2">

            <div className="w-full p-2 center relative">
              <p className="font-poppins font-regular text-[14px] text-brand-black">
                {t("filters")}
              </p>
              <button 
                onClick={handleFilterCard} 
                className="font-poppins font-bold text-brand-gray text-sm absolute left-4 top-1/2 -translate-y-1/2"
              >
                <div className='w-full h-full center gap-x-2'>
                  <i className=" fa-solid fa-chevron-left font-bold text-brand-gray text-icon-size"></i>
                  {t("back")}
                </div>
              </button>
              <button
                onClick={clearFiltersHandler}
                className=" absolute right-4 top-1/2 -translate-y-1/2  bg-white gap-x-2 font-popins font-regular text-xs lg:text-base text-brand-black px-4 py-4 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
              >
                {t("clear")}
              </button>
            </div>

            <div className='w-full center-col gap-y-2 relative'>
              {[
                { 
                  btnTxt: selectedBrand ? getSelectedBrandName() : t("allBrands"), 
                  btnIcon: undefined, 
                  data: [...brands].sort((a, b) => a.name.localeCompare(b.name)),
                  labelKey: "name", 
                  onItemClick: handleBrandSelection,
                  getLogoUrl: (item: any) => item.logoUrl 
                },
                { 
                  btnTxt: "models", 
                  btnIcon: undefined, 
                  data: [...new Set(models.map((model: any) => model.name))]
                  .map(name => models.find((model: any) => model.name === name))
                  .filter((model): model is any => model !== undefined)
                  .sort((a, b) => a.name.localeCompare(b.name)),
                  labelKey: "name", 
                  onItemClick: handleModelSelection 
                },
                { 
                  btnTxt: "cities", 
                  btnIcon: undefined, 
                  data: [...districts].sort((a, b) => a.name.localeCompare(b.name)), // Sorted districts
                  labelKey: "name", 
                  onItemClick: handleDistrictSelection 
                },
                { 
                  btnTxt: "sortBy", 
                  btnIcon: undefined, 
                  data: [...sorts].sort((a, b) => a.name.localeCompare(b.name)), // Sorted sorts
                  labelKey: "name",  
                  onItemClick: handleSortSelection
                },
              ].map((filter, index) => (
                <FilterInputToggleBtn
                  key={index}
                  btnTxt={filter.btnTxt}
                  btnIcon={filter.btnIcon}
                  getLogoUrl={filter.getLogoUrl}
                  data={filter.data}
                  labelKey={filter.labelKey}
                  isOpen={openCardIndex === index}
                  onToggle={() => handleCardToggle(index)}
                  onItemClick={filter.onItemClick || (() => {})}
                  onSort={() => {}}
                  clearFilters={clearFilters}
                />
              ))}
              <button onClick={handleFilterCard} className='w-[90%] p-4 rounded-base bg-primary font-poppins font-regular text-white text-md fixed bottom-10 left-1/2 -translate-x-1/2'>{t("showAdverts")}</button>
            </div>
          </div>
        }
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
            <div className='w-full h-1/2 px-4 py-6 bg-white rounded-t-base fixed bottom-0 left-0  start-col gap-y-4 lg:w-[200px] lg:h-fit lg:absolute lg:top-14  z-50'>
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

      <div className={`w-[90%]  ${phones.length === 0 ? "center" : "grid grid-cols-2 grid-rows-auto justify-items-center gap-4"} lg:gap-12 sm:grid-cols-3 md:grid-cols-4`}>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className='text-primary'>{error}</p>
        ) : phones.length === 0 ? (
          <NoContentCard/>
        ) : (
          <>
            {phones && phones.length > 0 ? (
              phones.map((phone, index) => (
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
                />))) : 
                (
                  <NoContentCard/>
                )}
                <div ref={sentinelRef} style={{ height: "10px" }}></div>
                {isFetchingMore && <p>Loading more...</p>}
            </>)}
      </div>
    </div>
  );
};

export default Body;
