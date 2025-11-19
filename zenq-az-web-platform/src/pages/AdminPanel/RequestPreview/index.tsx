import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Banner from '../../../components/banner';
import GoBackHeader from '../../../components/goback-header';
import Button from '../../../components/button';


interface PhoneData {
  id: number;
  brand: { id: number; name: string };
  model: { id: number; name: string };
  imageUrls: string[];
  color: string;
  os: string;
  cpu: { id: number; name: string };
  display: { id: number; type: string };
  battery: { id: number; capacity: string };
  camera: { id: number; resolution: string };
  mainMemory: { id: number; type: string; capacity: string };
  ram: { id: number; type: string; capacity: string };
  district: string;
  condition: string;
  price: number;
  dateCreated: string;
  comment: string;
  user: { firstName: string; lastName: string; phoneNumber: string };
  simProvider?: {
    id: number;
    name: string;
    imageUrl: string;
  };
  number: number;
  name: string;
}

const RequestPreview: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [showApproveCard, setShowApproveCard] = useState(false);
  const [showRejectCard, setShowRejectCard] = useState(false);
  const [phoneData, setPhoneData] = useState<PhoneData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [_rejectSuccess, setRejectSuccess] = useState<boolean | null>(null);
  const [_approveSuccess, setApproveSuccess] = useState<boolean | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const {t} = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const {idNumber, productCategory} = location.state || {};


  const handleApproveCard = () => {
    setShowApproveCard(!showApproveCard);
  }

  const handleRejectCard = () => {
    setShowRejectCard(!showRejectCard);
  }

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          throw new Error("No access token found");
        }
    
        const response = await fetch(
          `https://zenq.az:8081/api/v1/zeng/${productCategory}/admin/${idNumber}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
    
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
    
        const data: PhoneData = await response.json();
        setPhoneData(data);
      } catch (error) {
        setError("Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleReject = async () => {
    if (!phoneData) return;
    
    try {
      const token = localStorage.getItem("access_token");
      if (!token) {
        throw new Error("No access token found");
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/${productCategory}/reject/${idNumber}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to reject advert");
      }

      setRejectSuccess(true);  // Set the success state
      navigate('/adminPanel');
    } catch (error) {
      setRejectSuccess(false);  // Set the failure state
    } finally {
      setShowRejectCard(false);  // Close the confirmation card
    }
  };

  const handleApprove = async () => {
    if (!phoneData) return;
    
    try {
      const token = localStorage.getItem("access_token");
      if (!token) {
        throw new Error("No access token found");
      }

      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/${productCategory}/approve/${idNumber}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to reject advert");
      }

      setApproveSuccess(true);  // Set the success state
      navigate('/adminPanel');
    } catch (error) {
      setApproveSuccess(false);  // Set the failure state
    } finally {
      setShowApproveCard(false);  // Close the confirmation card
    }
  };

  const handleNext = () => {
    setCurrentImageIndex((prevIndex) => 
      phoneData?.imageUrls ? (prevIndex + 1) % phoneData?.imageUrls?.length : prevIndex
    );
  };
  
  const handlePrev = () => {
    setCurrentImageIndex((prevIndex) => 
      phoneData?.imageUrls ? (prevIndex - 1 + phoneData?.imageUrls?.length) % phoneData?.imageUrls?.length : prevIndex
    );
  };

  return (
    <div className="center">
      {isSmallScreen ? (
        <GoBackHeader pageHeader="Sign Up" displayBtn={false} btnTxt="" />
      ) : (
        <Banner />
      )}
      <div className="w-[1024px] center mt-16 lg:mt-36">
        <div className="w-[90%] lg:h-[800px] bg-white rounded-base start-col">
          {loading && <p>Loading...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {phoneData && (
            <>
              <div className='w-full h-[300px] center relative'>
                <img 
                  src={productCategory === 'sim' ? phoneData.simProvider?.imageUrl : phoneData.imageUrls?.[currentImageIndex]} 
                  alt="Product" 
                  className="max-w-[500px] h-full lg:rounded-base object-cover" 
                />
                <button onClick={handlePrev} className="absolute left-20 top-1/2 transform -translate-y-1/2 w-[16px] h-[16px] rounded-full bg-black text-white p-4 center">
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <button onClick={handleNext} className="absolute right-20 top-1/2 transform -translate-y-1/2 w-[16px] h-[16px] rounded-full bg-black text-white p-4 center ">
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
              </div>
              <div className="w-full h-[60%] p-4 start-col gap-y-4">
                <div className="w-full start-col">
                  <h1 className="font-poppins font-semibold text-brand-black text-xl">
                    {t("firstName")}: {phoneData?.user?.firstName}
                  </h1>
                  <h1 className="font-poppins font-semibold text-brand-black text-xl">
                    {t("userPhoneNumber")}: {phoneData?.user?.phoneNumber}
                  </h1>
                  <h1 className="font-poppins font-semibold text-brand-black text-xl">
                    {productCategory === "sim" ?  `${t("phoneNumber")}: ${phoneData?.number}` :  productCategory === 'accessory' ?  `${t("accName")}: ${phoneData?.name}` :  `${t("Brand")}: ${phoneData?.brand?.name}`}
                  </h1>
                  <h1 className="font-poppins font-semibold text-brand-black text-xl">
                    {productCategory === "sim" ?  `${t("provider")}: ${phoneData?.simProvider?.name}` : productCategory === 'accessory' ?  "" : `${t("Model")}: ${phoneData?.model?.name}`}
                  </h1>
                  <h1 className="font-poppins font-semibold text-brand-black text-xl">
                  {(productCategory === "sim" || productCategory === 'accessory') ? '' : `${t("Color")}: ${phoneData?.color}`}
                  </h1>
                  <h1 className="font-poppins font-semibold text-brand-black text-xl">
                    {t("price")}: {phoneData?.price} AZN
                  </h1>
                </div>
                <div className="w-full h-[200px] p-4 bg-primary-shadow rounded-base start">
                  <p className="font-poppins font-regular text-brand-black text-lg">
                    {phoneData?.comment}
                  </p>
                </div>
                <div className="w-full center-col gap-y-2">
                  <Button bgColor="primary" txtColor='white' btnTxt="Accept" onClick={handleApproveCard} />
                  <Button bgColor="transparent" txtColor='black' btnTxt="Reject" onClick={handleRejectCard} />
                </div>
                {showApproveCard && (
                  <div className="w-full h-screen bg-black bg-opacity-75 center fixed top-0 left-0 z-50">
                    <div className="w-[300px] bg-white rounded-base p-8 center-col gap-y-4">
                      <button onClick={handleApproveCard} className="w-full text-right">
                        <i className="fa-solid fa-x"></i>
                      </button>
                      <h1 className="font-poppins font-semibold text-brand-black text-3xl">
                        Are you sure? 
                      </h1>
                      <Button bgColor="primary" txtColor='white'  onClick={handleApprove} btnTxt={t("yes")} />
                    </div>
                  </div>
                )}
                {showRejectCard && (
                  <div className="w-full h-screen bg-black bg-opacity-75 center fixed top-0 left-0 z-50">
                    <div className="w-[300px] bg-white rounded-base p-8 center-col gap-y-4">
                      <button onClick={handleApproveCard} className="w-full text-right">
                        <i className="fa-solid fa-x"></i>
                      </button>
                      <h1 className="font-poppins font-semibold text-brand-black text-3xl">
                        Are you sure?
                      </h1>
                      <Button bgColor="primary" txtColor='white'  onClick={handleReject} btnTxt={t("yes")} />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestPreview;
