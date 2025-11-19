import React, { useState, useEffect } from "react";
import Banner from "../../components/banner";
import GoBackHeader from "../../components/goback-header";
import RequestPreviewCard from "./RequestPreviewCard";
import BottomNav from "../../components/bottom-navigation";

const AdminPanel: React.FC = () => {
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  
  // Get the last selected category from localStorage or use a default
  const [selectedCategory, setSelectedCategory] = useState(
    () => localStorage.getItem("lastSelectedCategory") || "phone"
  );

  const token = localStorage.getItem("access_token");
  const categories = ["phone", "tablet", "laptop", "sim", "accessory"];

  const formatCategory = (category: string) => {
    return category;
  };

  const handleCategoryClick = (category: string) => {
    const formattedCategory = formatCategory(category);
    setSelectedCategory(formattedCategory);
    // Store the selected category for future visits
    localStorage.setItem("lastSelectedCategory", formattedCategory);
    // Reset to first page when category changes
    setPage(1);
  };

  useEffect(() => {
    const handleResize = () => setIsSmallScreen(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://zenq.az:8081/api/v1/zeng/${selectedCategory}/admin?limit=10&page=${page}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();
      console.log(data);
      const key = selectedCategory === "phone" ? "phones" : 
                 selectedCategory === 'tablet' ? 'tablets' : 
                 selectedCategory === 'laptop' ? 'laptops' : 
                 selectedCategory === 'sim' ? 'sims' : 
                 selectedCategory === 'accessory' ? 'accessories' : '';
      setRequests(data[key] || []);
      setNextCursor(data.nextCursor || null);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Call `fetchRequests` when `selectedCategory` or `page` changes
  useEffect(() => {
    fetchRequests();
  }, [selectedCategory, page]);

  return (
    <div className="w-full center-col gap-y-4 mt-8 mb-8">
      {isSmallScreen ? (
        <GoBackHeader pageHeader="Admin Panel" displayBtn={false} btnTxt="" />
      ) : (
        <Banner />
      )}

      {/* Category Buttons */}
      <div className="w-[90%] center gap-4 mt-16 lg:mt-32 flex flex-wrap justify-center">
        {categories.map((category) => {
          const formattedCategory = formatCategory(category);
          return (
            <button
              key={category}
              className={`min-w-[150px] w-full sm:w-auto h-[50px] p-2 rounded-base font-poppins font-regular text-base sm:text-lg ${
                selectedCategory === formattedCategory ? "bg-primary text-white" : "bg-primary-bg text-black"
              }  hover:opacity-90 transition-opacity`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Requests Display */}
      <div className="w-full lg:w-[1024px] center-col mt-8 lg:mt-18 gap-y-4">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : requests.length > 0 ? (
          <>
            {requests.map((request) => (
              <RequestPreviewCard
                productCategory={selectedCategory}
                key={request?.id}
                idNumber={request?.id}
                requestBrand={request?.brand?.name || request?.number || request?.name}
                requestModel={request?.model?.name || request?.simProvider?.name}
                requestUser={`${request?.user?.firstName || ""} ${request?.user?.lastName || ""}`}
                requestTime={new Date(request?.dateCreated).toLocaleString()}
              />
            ))}

            <div className="flex justify-between w-full mt-4">
              <button
                disabled={page <= 1}
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                className={`px-4 py-2 border rounded ${
                  page <= 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
                }`}
              >
                Previous
              </button>

              <button
                disabled={!nextCursor}
                onClick={() => setPage((prev) => prev + 1)}
                className={`px-4 py-2 border rounded ${
                  !nextCursor ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-200"
                }`}
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <p>No requests found.</p>
        )}
      </div>
      <BottomNav/>
    </div>
  );
};

export default AdminPanel;