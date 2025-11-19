// React imports
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

// General imports
import GoBackHeader from '../../components/goback-header';
import Banner from '../../components/banner';

// AddImageBox imports
import coverimg1 from '../../assets/images/phone.png'
import coverimg2 from '../../assets/images/iphoneback.png'
import coverimg3 from '../../assets/images/plug.png'

// AddDetailBoxCard imports
import AddAdvertDetailBtn from '../../components/LaptopScreenComponents/AddAdvertDetailBtn';
import addAdvertData from '../../defaultdata/addadvertdata/phoneinfo.json';

// AddDetailBoxCard categories
const Categories = [
  "Phones",
  "Tablets",
  "laptops",
  "SIM Cards",
  "Accessories"
] as const;


const AddAdvert: React.FC = () => {

  const location = useLocation();
  const { editMode, productCategory, advertData } = location.state || {};

  // General states
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);

  // AddImageBox states
  const [selectedImages, setSelectedImages] = useState<string[]>([]); // Store image previews
  const [files, setFiles] = useState<File[]>([]);
  const [backendImages, setBackendImages] = useState<string[]>([]);
  
  

  // AddDetailBoxCard states
    const [openCardIndex, setOpenCardIndex] = useState<number | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<(typeof Categories)[number] | null>("Phones");
    const [selectedColor, setSelectedColor] = useState<string | null>(null);
    const [selectedUsage, setSelectedUsage] = useState<string | null>(null);  
    const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
    const [selectedStorage, setSelectedStorage] = useState<number | null>(null);
    const [selectedStorageType, setSelectedStorageType] = useState<string | null>(null);
    const [selectedStorageCapacity, setSelectedStorageCapacity] = useState<string | null>(null);
    const [selectedRam, setSelectedRam] = useState<number | null>(null);
    const [selectedRamType, setSelectedRamType] = useState<string | null>(null);
    const [selectedRamCapacity, setSelectedRamCapacity] = useState<string | null>(null);
    const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
    // Phone Data Fetch States
    const [selectedBrand, setSelectedBrand] = useState<number | null>(null);
    const [selectedModel, setSelectedModel] = useState<number | null>(null);
    const [selectedSIMType, setSelectedSIMType] = useState<string | null>(null);
    const [districts, setDistricts] = useState<{ id: number; name: string }[]>([]);
    const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
    const [models, setModels] = useState<{ id: number; name: string }[]>([]);
    const [storage, setStorage] = useState<{ id: number; name: string }[]>([]);
    const [ram, setRam] = useState<{ id: number; name: string }[]>([]);
    // Tablet Data Fetch States
    const [selectedTabletBrand, setSelectedTabletBrand] = useState<number | null>(null);
    const [selectedTabletModel, setSelectedTabletModel] = useState<number | null>(null);
    const [brandsTablet, setBrandsTablet] = useState<{ id: number; name: string }[]>([]);
    const [modelsTablet, setModelsTablet] = useState<{ id: number; name: string }[]>([]);
    const [storageTablet, setStorageTablet] = useState<{ id: number; name: string }[]>([]);
    const [ramTablet, setRamTablet] = useState<{ id: number; name: string }[]>([]);
    // Laptop States
    const [brandsLaptop, setBrandsLaptop] = useState<{ id: number; name: string }[]>([]);
    const [selectedLaptopBrand, setSelectedLaptopBrand] =   useState<number | null>(null);


    // SIM Card states
    const [simNumber, setSimNumber] = useState<string>("");
    const [simCardProviders, setSimCardProviders ] = useState<{ id: number; name: string }[]>([]);
    // Accessory states
    const [accName, setAccName] = useState("");
    const [accType, setAccType] = useState<{ id: number; name: string }[]>([]);
    const [selectedAccType, setSelectedAccType] = useState<string | null>(null);  
    // Price States 
    const [price, setPrice] = useState<number | "">();
 
    // AddAdvertCommentBox states
    const [charCount, setCharCount] = useState(0);
    const [text, setText] = useState("");

    // TermsConditionsContainer states
    const [check, setCheck] = useState(false);

    // Success card states
    const [isSuccessModalVisible, setIsSuccessModalVisible] = useState<boolean>(false);

  

  // General variables
  const token = localStorage.getItem('access_token')
  const { t } = useTranslation();

  const navigate = useNavigate();
  
  let isRefreshing = false;
  let refreshTokenPromise: any = null;

  // AddImageBox Variables
  const MAX_IMAGES = 5;

  // AddAdvertCommentBox variables
  const maxLength = 500;

  // General functions
  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024); 
  };
 
  useEffect(() => {
    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const RequiredAsterisk = () => (
  <span className="text-primary mr-1">*</span>);

  const refreshAuthToken = async (refreshTokenValue: string | null) => {
    try {
      const response = await fetch('https://zenq.az:8081/api/v1/zeng/auth/refresh-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'refreshToken': refreshTokenValue ? `Bearer `+refreshTokenValue : '',
        }
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      return data.access_token;
    } catch (error) {
      console.error('Error refreshing token:', error);
      console.log('removed tokens from local storage');
      localStorage.removeItem("access_token")
      localStorage.removeItem("refresh_token")
      navigate('/login');
      throw error;
    }
  };

  const refreshToken = async () => {
    try {
      if(!isRefreshing) {
        isRefreshing = true;
        const refreshTokenValue = localStorage.getItem("refresh_token");
        if (!refreshTokenValue) {
          navigate('/login');
          console.error('No refresh token available');
        }

        refreshTokenPromise = refreshAuthToken(refreshTokenValue)
        .then((newToken) => {
          isRefreshing = false; 
          refreshTokenPromise = null;
          return newToken;
        })
        .catch((error) => {
          isRefreshing = false;
          refreshTokenPromise = null;
          console.error('Error refreshing token:', error);
          navigate('/login');
        });
      }

      return refreshTokenPromise;
    }
    catch (error) {
      console.error('Error refreshing token:', error);
      navigate('/login');
      throw error;
    }
  }

  const fetchWithTokenRefresh = async (url: string, options: RequestInit = {}) => {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      navigate('/login');
      throw new Error('No access token available');
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (response.ok) {
        return response;
      }

      throw new Error(`Request failed with status ${response.status}`);
    } catch (error) {
      //console.error('API request failed:', error);

      const newToken = await refreshToken();

      const retryResponse = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${newToken}`,
        },
      });

      if (!retryResponse.ok) {
        throw new Error('Request failed after token refresh');
      }

      return retryResponse;
    }
  };

  const postWithTokenRefresh = async (url: string, data: any) => {
  const accessToken = localStorage.getItem("access_token");
  if (!accessToken) {
    navigate('/login');
    throw new Error('No access token available');
  }

  try {
    // First attempt with current token
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return response;
    }

    // If first attempt failed, try refreshing token
    const newToken = await refreshToken();
    
    const retryResponse = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${newToken}`,
      },
      body: JSON.stringify(data),
    });

    if (!retryResponse.ok) {
      throw new Error(`Request failed with status ${retryResponse.status}`);
    }

    return retryResponse;
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
};

  // AddImageBox functions
  const handleMultipleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files);

      if (backendImages.length + files.length + newFiles.length > MAX_IMAGES) {
        alert(`You can only upload up to ${MAX_IMAGES} images.`);
        return;
      }

      const newImageUrls = newFiles.map((file) => URL.createObjectURL(file));
      setFiles((prev) => [...prev, ...newFiles]);
      setSelectedImages((prev) => [...prev, ...newImageUrls]);
    }
  };

  const handleDeleteImage = (index: number) => {
    const imageToDelete = selectedImages[index];

    setSelectedImages((prev) => {
      const newImages = [...prev];
      newImages.splice(index, 1);
      return newImages;
    });

    // If the image is from backend
    if (backendImages.includes(imageToDelete)) {
      setBackendImages((prev) => prev.filter((img) => img !== imageToDelete));
    } else {
      // It's a newly uploaded file
      setFiles((prev) => {
        const newFiles = [...prev];
        newFiles.splice(index - backendImages.length, 1);
        return newFiles;
      });
    }
  };
  
  // AddDetailBoxCard functions
  const handleCardToggle = (index: number) => {
    setOpenCardIndex(openCardIndex === index ? null : index);
  };

    // General Data Fetches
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

      fetchDistricts();
    }, [])
    
    // Phone Data Fetches
    useEffect(() => {
      const fetchBrands = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/brand/phone");
          const data = await response.json();
          setBrands(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
      const fetchStorage = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/component/storage");
          const data = await response.json();
          setStorage(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
      const fetchRam = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/component/ram");
          const data = await response.json();
          setRam(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
  
        
      fetchBrands();
      fetchStorage();
      fetchRam();
    }, []);
    
    useEffect(() => {
      if (selectedBrand === null) {
        setModels([]);
        return;
      }
    
      const fetchModels = async () => {
        if (typeof selectedBrand !== 'number') {
          console.error("selectedBrand must be a number:", selectedBrand);
          return;
        }
    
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
      


    // Tablet Data Fetchs
    useEffect(() => {
      const fetchBrandsTablet = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/brand/tablet");
          const data = await response.json();
          setBrandsTablet(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
      const fetchStorageTablet = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/component/storage");
          const data = await response.json();
          setStorageTablet(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
      const fetchRamTablet = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/component/ram");
          const data = await response.json();
          setRamTablet(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
  
      fetchBrandsTablet();
      fetchStorageTablet();
      fetchRamTablet();
    }, []);

    
    useEffect(() => {
      if (selectedTabletBrand === null) {
        setModelsTablet([]);
        return;
      }
    
      const fetchModelsTablet = async () => {
        if (typeof selectedTabletBrand !== 'number') {
          console.error("selectedTabletBrand must be a number:", selectedBrand);
          return;
        }
    
        try {
          const response = await fetch(`https://zenq.az:8081/api/v1/zeng/model/${selectedTabletBrand}`);
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          const data = await response.json();
          setModelsTablet(data);
        } catch (error) {
          console.error("Failed to fetch models:", error);
        }
      };
    
      fetchModelsTablet();
    }, [selectedTabletBrand]);

    const handleTabletBrandSelection = (brand: { id: number; name: string }) => {
      setSelectedTabletBrand(brand.id); // Use `brand.id` instead of the entire object
    };

    const handleTabletModelSelection = (model: { id: number; name: string }) => {
      setSelectedTabletModel(model.id);
    };

    // Laptop Data Fetches

    useEffect(() => {
      const fetchBrandsLaptop = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/brand/laptop");
          const data = await response.json();
          setBrandsLaptop(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };
  
      fetchBrandsLaptop();
    }, []);

     const handleLaptopBrandSelection = (brand: { id: number; name: string }) => {
      setSelectedLaptopBrand(brand.id);
    };


    // SIM Cards fetches
    useEffect(() => {
      const fetchSimProviders = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/sim/providers");
          const data = await response.json();
          console.log(data);
          setSimCardProviders(data);
        } catch (error) {
          console.error("Failed to fetch brands:", error);
        }
      };

      fetchSimProviders();
    }, [])

    // Accessory fetches
    useEffect(() => {
      const fetchAccTypes = async () => {
        try {
          const response = await fetch("https://zenq.az:8081/api/v1/zeng/accessory/type");
          const data: string[] = await response.json();
          console.log("Fetched Data:", data); // Ensure this logs an array of strings
    
          // Convert array of strings into array of objects
          const formattedData = data.map((item, index) => ({ id: index, name: item }));
    
          setAccType(formattedData);
        } catch (error) {
          console.error("Failed to fetch accessory types:", error);
        }
      };
    
      fetchAccTypes();
    }, []);
   

  // AddAdvert Functions
  const handleBrandSelection = (brand: { id: number; name: string }) => {
    setSelectedBrand(brand.id); // Use `brand.id` instead of the entire object
  };

  const handleModelSelection = (model: { id: number; name: string }) => {
    setSelectedModel(model.id);
  };

  const handleStorageSelection = (storage: { id: number; type: string; capacity: string }) => {
    setSelectedStorage(storage.id);
    setSelectedStorageType(storage.type); 
    setSelectedStorageCapacity(storage.capacity); 
  };

  const handleRamSelection = (ram: { id: number; type: string; capacity: string }) => {
    setSelectedRam(ram.id);
    setSelectedRamType(ram.type); 
    setSelectedRamCapacity(ram.capacity); 
  };

  const handleDistricSelection = (district: { id: number }) => {
    setSelectedDistrict(district.id);
  };

  

  // AddAdvertCommentBox functions
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCharCount(e.target.value.length);
    const newText = e.target.value;
    setText(newText);  // Update text state with the current input
    setCharCount(newText.length);  // Update charCount based on input length
  };

  

  // TermsConditionsContainer functions
  const handelCheck = () => {
    setCheck(!check);
  }
  
  useEffect(() => {
  if (editMode && advertData) {
    // Set the category based on the productCategory
    setSelectedCategory(
      productCategory === 'phone' ? 'Phones' :
      productCategory === 'tablet' ? 'Tablets' :
      productCategory === 'laptop' ? 'laptops' :
      productCategory === 'sim' ? 'SIM Cards' :
      productCategory === 'accessory' ? 'Accessories' 
      : null
    );

    // Common fields
    if (advertData.district) setSelectedDistrict(advertData.district);
    if (advertData.price) setPrice(advertData.price);
    if (advertData.comment) {
      setText(advertData.comment);
      setCharCount(advertData.comment.length);
    }

    // Product-specific fields
    if (productCategory === 'phone') {
      if (advertData.brand) setSelectedBrand(advertData.brand);
      if (advertData.model) setSelectedModel(advertData.model);
      if (advertData.color) setSelectedColor(advertData.color);
      if (advertData.condition) setSelectedUsage(advertData.condition);
      if (advertData.mainMemory) {
        setSelectedStorage(advertData.mainMemory.id);
        setSelectedStorageType(advertData.mainMemory.type);
        setSelectedStorageCapacity(advertData.mainMemory.capacity);
      }
      if (advertData.ram) {
        setSelectedRam(advertData.ram.id);
        setSelectedRamType(advertData.ram.type);
        setSelectedRamCapacity(advertData.ram.capacity);
      }
      if (productCategory === 'phone' && advertData.simType) {
        setSelectedSIMType(advertData.simType);
      }
      if (advertData.imageUrls) {
        setBackendImages(advertData.imageUrls);
        setSelectedImages(advertData.imageUrls);
      }
    } 
    else if (productCategory === 'tablet') {
        if (advertData.brand) setSelectedTabletBrand(advertData.brand);
        if (advertData.model) setSelectedTabletModel(advertData.model);
        if (advertData.color) setSelectedColor(advertData.color);
        if (advertData.condition) setSelectedUsage(advertData.condition);
        if (advertData.mainMemory) {
          setSelectedStorage(advertData.mainMemory.id);
          setSelectedStorageType(advertData.mainMemory.type);
          setSelectedStorageCapacity(advertData.mainMemory.capacity);
        }
        if (advertData.ram) {
          setSelectedRam(advertData.ram.id);
          setSelectedRamType(advertData.ram.type);
          setSelectedRamCapacity(advertData.ram.capacity);
        }
        if (advertData.imageUrls) {
          setBackendImages(advertData.imageUrls);
          setSelectedImages(advertData.imageUrls);
        }
    } 
    else if (productCategory === 'laptop') {
      if (advertData.brand) setSelectedLaptopBrand(advertData.brand);
      if (advertData.condition) setSelectedUsage(advertData.condition);
      if (advertData.imageUrls) {
        setBackendImages(advertData.imageUrls);
        setSelectedImages(advertData.imageUrls);
      }
    } 
    else if (productCategory === 'sim') {
      if (advertData.simProvider) setSelectedProvider(advertData.simProvider);
      if (advertData.number) setSimNumber(advertData.number);
    } 
    else if (productCategory === 'accessory') {
      if (advertData.name) setAccName(advertData.name);
      if (advertData.type) setSelectedAccType(advertData.type);
      if (advertData.condition) setSelectedUsage(advertData.condition);
      if (advertData.imageUrls) {
        setBackendImages(advertData.imageUrls);
        setSelectedImages(advertData.imageUrls);
      }
    }
  }
}, [editMode, productCategory, advertData]);

  // AddAdvertBtn functions 
  const handlePublishAdvert = async () => {
  if (!check) {
    alert(t("acceptTermsAlert"));
    return;
  }

  if (selectedCategory !== "SIM Cards" && files.length === 0 && !editMode) {
    alert(t("uploadImageAlert"));
    return;
  }
    // Validate price (required for all categories)
  if (price === undefined) {
    alert(t("enterPriceAlert"));
    return;
  }

  // Validate district (required for all categories)
  if (!selectedDistrict) {
     alert(t("selectDistrictAlert"));
    return;
  }

  // Category-specific validations
  if (selectedCategory === "Phones") {
    if (!selectedBrand) {
      alert(t("selectBrandAlert"));
      return;
    }
    if (!selectedModel) {
      alert(t("selectModelAlert"));
      return;
    }
    if (!selectedColor) {
      alert(t("selectColorAlert"));
      return;
    }
    if (!selectedUsage) {
      alert(t("selectUsageAlert"));
      return;
    }
    if (!selectedStorage) {
     alert(t("selectStorageAlert"));
      return;
    }
    if (!selectedRam) {
     alert(t("selectRamAlert"));
      return;
    }
    if (!selectedSIMType) {
      alert(t("selectSimTypeAlert"));
      return;
    }
  } 
  else if (selectedCategory === "Tablets") {
    if (!selectedTabletBrand) {
      alert(t("selectBrandAlert"));
      return;
    }
    if (!selectedTabletModel) {
      alert(t("selectModelAlert"));
      return;
    }
    if (!selectedColor) {
      alert(t("selectColorAlert"));
      return;
    }
    if (!selectedUsage) {
      alert(t("selectUsageAlert"));
      return;
    }
    if (!selectedStorage) {
       alert(t("selectStorageAlert"));
      return;
    }
    if (!selectedRam) {
      alert(t("selectRamAlert"));
      return;
    }
  } 
   else if (selectedCategory === "laptops") {
    if (!selectedLaptopBrand) {
      alert(t("selectBrandAlert"));
      return;
    }
    if (!selectedUsage) {
      alert(t("selectUsageAlert"));
      return;
    }
  } 
  else if (selectedCategory === "SIM Cards") {
    if (!selectedProvider) {
      alert(t("selectProviderAlert"));
      return;
    }
    if (!simNumber || simNumber.trim() === "") {
      alert(t("enterSimNumberAlert"));
      return;
    }
  } 
  else if (selectedCategory === "Accessories") {
    if (!accName || accName.trim() === "") {
      alert(t("enterAccessoryNameAlert"));
      return;
    }
    if (!selectedAccType) {
     alert(t("selectAccessoryTypeAlert"));
      return;
    }
  }

  try {
    // Use existing images in edit mode, otherwise start with empty array
    let uploadedImages: string[] = [...backendImages];

    // Upload new images if not in edit mode and not SIM Cards
    if (files.length > 0 && selectedCategory !== "SIM Cards") {
      const fileForm = new FormData();
      files.forEach((file) => fileForm.append("files", file));

      const imageUploadResponse = await fetchWithTokenRefresh(
        "https://zenq.az:8081/api/v1/zeng/storage/upload",
        {
          method: 'POST',
          body: fileForm,
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!imageUploadResponse.ok) {
        throw new Error("Image upload failed.");
      }

      const newUploaded = await imageUploadResponse.json();
      uploadedImages = [...backendImages, ...newUploaded];
    }

    // Determine the endpoint based on product category
    const endpointUrl = `https://zenq.az:8081/api/v1/zeng/${
      selectedCategory === "Phones"
        ? "phone"
        : selectedCategory === "Tablets"
        ? "tablet"
        : selectedCategory === "laptops"
        ? "laptop"
        : selectedCategory === "SIM Cards"
        ? "sim"
        : selectedCategory === "Accessories"
        ? "accessory"
        : ""
    }`;
 

    // Prepare the request payload
    const requestPayload = {
      id: editMode ? advertData.id : null,
      brandId: selectedCategory === "Phones" ? selectedBrand : selectedCategory === "Tablets" ? selectedTabletBrand : selectedCategory === "laptops" ? selectedLaptopBrand : undefined,
      modelId: selectedCategory === "Phones" ? selectedModel : selectedCategory === "Tablets" ? selectedTabletModel : undefined,
      districtId: selectedDistrict,
      number: selectedCategory === "SIM Cards" ? simNumber : undefined,
      name: selectedCategory === "Accessories" ? accName : undefined,
      imageUrls: selectedCategory === 'SIM Cards' ? undefined : uploadedImages,
      color: selectedCategory === 'SIM Cards' || selectedCategory === 'Accessories' || selectedCategory === 'laptops' ? undefined : selectedColor,
      mainMemory: selectedCategory === "Phones" || selectedCategory === "Tablets" ? { 
        id: selectedStorage, 
        type: selectedStorageType, 
        capacity: selectedStorageCapacity 
      } : undefined,
      ram: selectedCategory === "Phones" || selectedCategory === "Tablets" ? { 
        id: selectedRam, 
        type: selectedRamType, 
        capacity: selectedRamCapacity 
      } : undefined,
      comment: text,
      condition: selectedCategory === 'SIM Cards' || selectedCategory === 'Accessories' ? undefined : selectedUsage,
      simType: selectedCategory === "Phones" ? selectedSIMType : undefined,
      price: price === "" ? 0 : price,
      // SIM specific fields
      simProviderId: selectedCategory === "SIM Cards" ? selectedProvider : undefined,
      // Accessory specific fields
      type: selectedCategory === "Accessories" ? selectedAccType : undefined,
    };

    // Clean the payload by removing undefined fields
    const cleanedPayload = Object.fromEntries(
      Object.entries(requestPayload).filter(([_, v]) => v !== undefined)
    );

    console.log("Sending Advert Payload:", JSON.stringify(cleanedPayload, null, 2));

   const advertResponse = await postWithTokenRefresh(
      endpointUrl, 
      cleanedPayload
    );

    if (selectedCategory === "SIM Cards") {
      if (advertResponse.ok) {
        setIsSuccessModalVisible(true);
        return; // Early return since we don't expect JSON for SIM cards
      } else {
        const errorText = await advertResponse.text();
        throw new Error(errorText ||  t("simSubmitError"));
      }
    }


    const responseData = await advertResponse.json();
    console.log("Advert Response Data:", responseData);

    if (advertResponse.ok) {
      setIsSuccessModalVisible(true);
    } else {
       alert(t("submitErrorAlert"));
    }
  } catch (error: any) {
    console.error("Error submitting advert:", error);
    alert(t("submitFailedAlert") + error.message);
  }
};

 
  return (
    <div className="pb-12 mt-16 lg:center-col lg:mt-36">
      {isSmallScreen ? (
        <GoBackHeader pageHeader="newAdvert" displayBtn={false} btnTxt="" />
      ) : (
        <Banner />
      )}
      <div className="lg:w-[1024px]">
        {/* AddImageBox part */}
        <div className="w-full center-col gap-y-8">
          <div className='w-[90%] p-4 bg-white rounded-base start-col gap-y-4'>
            <h1 className="w-full start font-poppins font-bold text-brand-black text-xl">
              <RequiredAsterisk />1) {t("stepOne")} 
            </h1>
            <div className='w-full grid grid-rows-4 lg:grid-cols-4 lg:grid-rows-1 gap-4'>
              {Categories?.map((category, index) => (
                <button
                key={index}
                onClick={() => setSelectedCategory(category)}
                className={`w-full p-4 rounded-base font-poppins center text-sm lg:text-lg ${
                  selectedCategory === category ? "bg-primary text-white" : "bg-primary-shadow"
                  }`}
                  >
                  {t(`${category}`)}
                </button>
              ))}
            </div>
          </div>
          {selectedCategory !== "SIM Cards" &&
            <div className="w-[90%] h-[90%] p-4 rounded-base bg-white flex flex-col items-center justify-center gap-y-4">
            <h1 className="w-full start font-poppins font-bold text-brand-black text-xl">
              <RequiredAsterisk />2) {t("stepTwo")} 
            </h1>
            <div className="w-full p-4 bg-primary-shadow rounded-base">
              <h1 className="font-poppins font-light text-primary text-brand-red text-sm lg:text-xl">
                {t("warning")}
              </h1>
            </div>
            {selectedImages.length > 0 ? (
              <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 place-items-center gap-4">
                {selectedImages.map((image, index) => (
                  <div
                    key={index}
                    className="relative w-full max-w-[240px] aspect-w-16 aspect-h-9 bg-gray-100 rounded-base"
                  >
                    <img
                      src={image}
                      alt={`Selected ${index}`}
                      className="w-full h-full object-cover rounded-base"
                    />
                    <button
                      className="absolute top-2 right-2 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center"
                      onClick={() => handleDeleteImage(index)}
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full grid grid-cols-3 place-items-center">
                {[coverimg1, coverimg2, coverimg3].map((img, idx) => (
                  <div
                    key={idx}
                    className="w-[45px] h-[80px] md:w-[135px] md:h-[240px] lg:w-[135px] lg:h-[240px]"
                  >
                    <img src={img} alt={`iphone cover ${idx + 1}`} className="w-full h-full" />
                  </div>
                ))}
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              id="upload-images"
              onChange={handleMultipleImageSelect}
            />
            <label
              htmlFor="upload-images"
              className="w-full font-poppins font-semibold center bg-primary text-white p-2 rounded-lg cursor-pointer m-4"
            >
              {t("pickImages")}
            </label>
          </div> 
          }
          
        </div>
        {/* AddDetailBoxCard part */}
        <div className="w-full flex items-center justify-center mt-8">
          <div className="w-[90%] h-full p-4 bg-white rounded-base center-col gap-y-4">
            <h1 className="w-full start font-poppins font-bold text-brand-black text-xl">
              <RequiredAsterisk />{selectedCategory !== "SIM Cards" ? "3)" : "2)"} {t("stepThree")} 
            </h1>
            <div className='w-full h-full flex flex-col items-start justify-start gap-y-4 lg:grid lg:grid-cols-4 lg:gap-8'>
              {[
                {
                  btnTxt: "Cities",
                  data: districts, 
                  labelKey: "name",
                  onItemClick: handleDistricSelection,
                },
                {
                  btnTxt: "brands",
                  data: selectedCategory === "Phones" ? brands : selectedCategory === "Tablets" ? brandsTablet : selectedCategory === "laptops" ? brandsLaptop : undefined,
                  labelKey: "name",
                  onItemClick: selectedCategory === 'Phones' ? handleBrandSelection : selectedCategory === "Tablets" ? handleTabletBrandSelection : selectedCategory === "laptops" ? handleLaptopBrandSelection : undefined,
                },
                {
                  btnTxt: "Models",
                  data: selectedCategory === "Phones" ? models : selectedCategory === "Tablets" ? modelsTablet : undefined, labelKey: "name",
                  onItemClick: selectedCategory === 'Phones' ? handleModelSelection : handleTabletModelSelection,
                },
                {
                  btnTxt: "Usage",
                  data: selectedCategory === 'Phones' || selectedCategory === 'Tablets' || selectedCategory  === 'laptops' ? addAdvertData.Usage.map((Usage) => ({ name: Usage })) : undefined,
                  labelKey: "name",
                  onItemClick: (usage: { name: string }) => setSelectedUsage(usage.name),
                },
                {
                  btnTxt: "Color",
                  data: selectedCategory === "Phones" || selectedCategory === "Tablets" ? addAdvertData.Color.map((Color) => ({ name: Color })) : undefined,
                  labelKey: "name",
                  onItemClick: (color: { name: string }) => setSelectedColor(color.name),
                },                
                {
                  btnTxt: "SIM Type",
                  data: selectedCategory === "Phones" ? addAdvertData.simTypes.map((simTypes) => ({ name: simTypes })) : undefined,
                  labelKey: "name",
                  onItemClick: (sim: { name: string }) => setSelectedSIMType(sim.name),
                },                
                {
                  btnTxt: "Providers",
                  data: selectedCategory === "SIM Cards" ? simCardProviders: undefined,                  
                  labelKey: "name",
                  onItemClick: (providers: { id: string }) => setSelectedProvider(providers.id)
                },
                {
                  btnTxt: "Storage",
                  data: selectedCategory === "Phones" ? storage : selectedCategory === "Tablets" ? storageTablet : undefined, labelKey: "capacity",
                  onItemClick: handleStorageSelection,
                },
                {
                  btnTxt: "Memory",
                  data: selectedCategory === "Phones" ? ram : selectedCategory === "Tablets" ? ramTablet : undefined, labelKey: "capacity",
                  onItemClick: handleRamSelection,
                },
                {
                  btnTxt: "Type",
                  data: selectedCategory === "Accessories" ? accType : undefined,
                  labelKey: "name",
                  onItemClick: (type: { name: string }) => setSelectedAccType(type.name),
                }
              ].map((filter, index) => (
                <AddAdvertDetailBtn
                  key={index}
                  btnTxt={filter.btnTxt}
                  data={filter.data}
                  labelKey={filter.labelKey}
                  isOpen={openCardIndex === index}
                  onToggle={() => handleCardToggle(index)}
                  onItemClick={filter.onItemClick || (() => {})}
                />
              ))}

              { selectedCategory === 'SIM Cards' ? (
                <button className="w-full lg:w-[200px] lg:h-[60px] lg:p-4 lg:bg-primary-shadow lg:rounded-base lg:center-between font-poppins font-regular text-base text-brand-black">
               <input
                  placeholder={t("phoneNumber")}
                  type="tel"  // Changed from "number" to "tel" for better mobile keyboard support
                  className="w-full border-b-[1px] px-4 py-2 border-brand-black bg-transparent outline-none no-spinner lg:p-0"
                  value={simNumber}
                  onChange={(e) => {
                    setSimNumber(e.target.value);  // Directly use the string value
                  }}
                />
              </button>
              ) : null}

              { selectedCategory === 'Accessories' ? (
                <button className="w-full lg:w-[200px] lg:h-[60px] lg:p-4 lg:bg-primary-shadow lg:rounded-base lg:center-between font-poppins font-regular text-base text-brand-black">
                  <input
                    placeholder={t("accessoryName")}
                    type="text"
                    className="w-full border-b-[1px] px-4 py-2 border-brand-black bg-transparent outline-none no-spinner lg:p-0"
                    value={accName}
                    onChange={(e) => {
                      let value = String(e.target.value);
                      setAccName(value);
                    }}
                  />
              </button>
              ) : null}
              


              <button className="w-full lg:w-[200px] lg:h-[60px] lg:p-4 lg:bg-primary-shadow lg:rounded-base lg:center-between font-poppins font-regular text-base text-brand-black">
              <input
                  placeholder={t("price") + " 1-10000azn"}
                  type="number"
                  className="w-full border-b-[1px] px-4 py-2 border-brand-black bg-transparent outline-none no-spinner lg:p-0"
                  min={1}
                  max={10000000}
                  value={price}
                  onChange={(e) => {
                    const inputValue = e.target.value;
                    
                    // If input is empty, set to empty string
                    if (inputValue === "") {
                      setPrice("");
                      return;
                    }
                    
                    let value = Number(inputValue);
                    
                    // Apply constraints only if there's a value
                    if (value > 10000000) {
                      value = 10000000;
                    } else if (value < 1) {
                      value = 1;
                    }
                    setPrice(value);
                  }}
                />
              </button>
            </div>
          </div>
        </div>
        {/* AddAdvertComment part */}
        <div className="w-full h-[300px] center relative">
          <div className="w-[90%] h-[90%] p-4 rounded-base bg-white center-col gap-y-4 relative">
            <h1 className="w-full start font-poppins font-bold text-brand-black text-xl">
              <RequiredAsterisk />{selectedCategory !== "SIM Cards" ? "4)" : "3)"} {t("stepFour")} 
            </h1>
            <textarea
              placeholder={t("yourComment")}
              maxLength={maxLength}
              value={text}
              onChange={handleInputChange}
              className="w-full h-full p-4 rounded-base bg-primary-shadow outline-none font-poppins text-lg text-brand-black resize-none"
            />
            <div className="absolute bottom-10 right-10 text-lg text-brand-gray font-poppins font-semibold">
              {charCount}/{maxLength}
            </div>
          </div>
        </div>
        {/* TermsConditionsContainer part */}
        <div className="w-full center mt-8">
          <div className="w-[90%] center-start gap-x-4">
            <button
              onClick={handelCheck}
              className={`w-[18px] h-[18px] border-2 border-primary rounded-base ${
                check ? "bg-primary" : "bg-white"
              } rounded-sm center`}
            >
              {check ? <i className="fa-solid fa-check text-white"></i> : ""}
            </button>
            <Link
              to={"/termsConditionsCard"}
              className="bg-transparent font-poppins font-semibold text-lg text-brand-black"
            >
              {t("termsConditions")}
            </Link>
          </div>
        </div>
        {/* AddAdvertBtn part */}
        <div className="w-full flex items-center justify-center mt-8">
          <button
             onClick={handlePublishAdvert}
            className={`w-[90%] h-[50px] ${check ? "bg-primary" : "bg-primary-light"} rounded-base flex items-center justify-center font-poppins font-semibold text-base text-white transition-all fade-in-out`}
          >
            {t("submit")}
          </button>
        </div>
        {isSuccessModalVisible && (
          <div className="w-full h-screen bg-brand-black bg-opacity-75 fixed top-0 left-0 z-50">
            <div className="center-absolute w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-base bg-white center-col gap-y-2">
              <h1 className="font-poppins font-bold text-primary text-lg text-center lg:text-xl">
                {editMode ?
                  t("successfulEdit")
                  :
                  t("successfulPost")
                }
              </h1>
              <p className=" text-center font-poppins font-regular text-brand-black text-[12px] lg:text-sm">
                {t("advertProcessInfo")}
              </p>
              <Link
                to={"/"}
                className=" w-[90%] font-poppins font-semibold text-white text-base bg-primary rounded-base px-4 py-2 center mt-4" 
              >
                {t("home")}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
  
};

export default AddAdvert;