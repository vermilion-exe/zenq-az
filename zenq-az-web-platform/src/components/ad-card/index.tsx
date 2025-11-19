import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleLike } from '../../store/likedAdsSlice';
import { RootState } from '../../store/store';
import { useTranslation } from 'react-i18next';

interface AdCardProps {
  id: string;
  imageUrls: string;
  price: string;
  brand: string;
  model: string;
  specs: string;
  condition: string;
  city: string;
  published: string;
  productCategoryName: string;
  onClick: () => void;
}

const AdCard: React.FC<AdCardProps> = ({
  id,
  imageUrls,
  price,
  brand,
  model,
  specs,
  condition,
  city,
  published,
  productCategoryName,
  onClick,
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const likedAds = useSelector((state: RootState) => state.likedAds.likedAds);

  // 🧠 Get initial seen count from localStorage (default 0)
  const getSeenCount = (adId: string): number => {
    const seenData = JSON.parse(localStorage.getItem('seenCounts') || '{}');
    return seenData[adId] || 0;
  };

  // 📈 Function to increase seen count
  const incrementSeenCount = (adId: string): number => {
    const seenData = JSON.parse(localStorage.getItem('seenCounts') || '{}');
    const newCount = (seenData[adId] || 0) + 1;
    seenData[adId] = newCount;
    localStorage.setItem('seenCounts', JSON.stringify(seenData));
    return newCount;
  };

  // 👁️ Local state for the current ad's seen count
  const [seenCount, setSeenCount] = useState<number>(getSeenCount(id));

  const handleLike = () => {
    dispatch(
      toggleLike({
        id,
        imageUrls,
        price,
        brand,
        model,
        specs,
        condition,
        city,
        published,
        productCategoryName,
      })
    );
  };

  // 🚀 When user clicks the ad card
  const handleAdClick = () => {
    const updatedCount = incrementSeenCount(id);
    setSeenCount(updatedCount);
    onClick(); // Keep your existing logic
  };

  const formatPrice = (price: string) => {
    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice)) return price;
    return new Intl.NumberFormat('en-US', { style: 'decimal', useGrouping: true })
      .format(numericPrice)
      .replace(/,/g, '\u00A0');
  };

  return (
    <div className="w-[170px] h-[250px] bg-white rounded-base flex flex-col items-center justify-center relative shadow-sm lg:scale-110 flex-shrink-0">
      {/* ❤️ Like button */}
      <button
        onClick={handleLike}
        className="w-[24px] h-[24px] rounded-full center absolute top-3 right-3 z-10"
      >
        {likedAds.some((ad) => ad.id === id) ? (
          <i className="fa-solid fa-heart text-primary text-xl"></i>
        ) : (
          <i className="fa-regular fa-heart text-white text-xl"></i>
        )}
      </button>

      {/* 🔗 Ad link */}
      <Link
        state={{ id, productCategory: productCategoryName }}
        to={`/phone-preview/${productCategoryName}/${id}`}
        className="w-full h-full"
        onClick={handleAdClick} // 👁️ Count when clicked
      >
        <img
          src={productCategoryName === 'sim' ? imageUrls : imageUrls[0]}
          alt={t('Ad Image')}
          className="w-full h-[50%] rounded-t-base object-cover"
        />
        <div className="w-full h-[50%] bg-white px-2 py-2 rounded-base flex flex-col items-start justify-between">
          <div className="w-full flex flex-col items-start justify-start">
            <p className="font-poppins font-semibold text-brand-black text-[14px]">
              {formatPrice(price)} {t('AZN')}
            </p>
            <p className="font-poppins font-regular text-brand-black text-[13px]">
              {t(brand)} {t(model)}
            </p>
            <p className="font-poppins font-regular text-brand-gray text-[12px]">
              {t(specs)}
            </p>
            <p className="font-poppins font-regular text-brand-gray text-[12px]">
              {t(condition)}
            </p>
          </div>

          {/* 👁️ Show views */}
          <p className="font-poppins font-regular text-brand-gray text-[10px]">
            {t('views')} {seenCount} 
          </p>

          <p className="font-poppins font-regular text-brand-gray text-[10px]">
            {t(city)} - {t(published)}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default AdCard;
