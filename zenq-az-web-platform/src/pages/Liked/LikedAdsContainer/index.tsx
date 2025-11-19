import React from 'react';
import AdCard from '../../../components/ad-card';
import NoContentCard from '../../../components/no-content-card';
import { RootState } from '../../../store/store';
import { useSelector } from 'react-redux';

const LikedAdsContainer: React.FC = () => {
  const likedAds = useSelector((state: RootState) => state.likedAds.likedAds);

  return (
    <div className={`w-full ${ likedAds.length === 0 ? "center" : "grid grid-cols-2 gap-y-4 justify-items-center sm:grid-cols-3 md:grid-cols-4"} p-4 lg:w-[1024px]`}>
      {likedAds.length === 0 ? (
        <NoContentCard/>  
        ) : (
        likedAds.map((ad) => (
          <AdCard
            key={ad.id}
            id={ad.id}
            productCategoryName={ad.productCategoryName}
            imageUrls={ad.imageUrls}
            price={ad.price}
            brand={ad.brand}
            model={ad.model}
            specs={ad.specs}
            condition={ad.condition}
            city={ad.city}
            published={ad.published}
            onClick={() => {}}
          />
        ))
      )}
    </div>
  );
};

export default LikedAdsContainer;