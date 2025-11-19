import React, { useState, useRef } from 'react';
import ImageBox from './ImageBox';
import img01 from '../../../assets/Images/phone.png';
import img02 from '../../../assets/Images/iphoneback.png';
import img03 from '../../../assets/Images/plug.png';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const AddImageBox: React.FC = () => {
  const [selectedImages, setSelectedImages] = useState<(string | undefined)[]>([undefined, undefined, undefined]);
  const [fileUrls, setfileUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const token = localStorage.getItem('access_token')
  const { t } = useTranslation();

  const handleImageSelect = async (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      const fileForm = new FormData;
      fileForm.append("file", selectedFile);
      const imageUrl = URL.createObjectURL(selectedFile);
      setSelectedImages((prev) => {
        const newImages = [...prev];
        newImages[index] = imageUrl;
        return newImages;
      });
      try {
        const response = await axios.post("http://zenq.az:8081/api/v1/zeng/storage/upload", {
          file: fileForm
        },
        {headers: {Authorization: `Bearer ${token}`}} 
      )
        setfileUrls([...fileUrls, response.data])
      } catch (error: any) {
        alert(error.message)
      }
    }
  };

  const handlePickImage = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const selectedFile = event.target.files[0];
      const imageUrl = URL.createObjectURL(selectedFile);

      // Prevent adding more than 5 images
      setSelectedImages((prev) => {
        if (prev.length < 5) {
          return [...prev, imageUrl];
        } else {
          alert(t('onlyFiveImages'));
          return prev;
        }
      });
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleDeleteImage = (index: number) => {
    setSelectedImages((prev) => {
      const newImages = [...prev];
      newImages[index] = undefined;
      return newImages;
    });
  };

  return (
    <div className="w-full center">
      <div className="w-[90%] h-[90%] p-4 rounded-base bg-white flex flex-col items-center justify-center gap-y-4">
        <h1 className='w-full start font-poppins font-bold text-brand-black text-xl '>1) {t("stepOne")} </h1>
        <div className="w-full p-4 bg-primary-shadow rounded-base">
          <h1 className="font-poppins font-light text-primary text-brand-red text-sm lg:text-xl">
            {t('warning')}
          </h1> 
        </div>
        <div className="w-full grid grid-cols-3 lg:grid-cols-4 place-items-center gap-y-4">
          {selectedImages.map((image, index) => (
            <div key={index} className="relative lg:w-[150px] lg:h-[150px] lg:center">
              <ImageBox boxImg={image || [img01, img02, img03][index]} importedImg={image || ''} />
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                onChange={(event) => handleImageSelect(index, event)}
              />
              {/* Delete button */}
              {image && (
                <button
                  className="absolute top-2 right-2 bg-primary text-white rounded-full w-8 h-8 center z-10"
                  onClick={() => handleDeleteImage(index)}
                >
                  <i className="fa-solid fa-trash text-white text-lg"></i>
                </button>
              )}
            </div>
          ))}
          {/* Hide the button when 5 images are uploaded */}
          {selectedImages.filter((img) => img).length < 5 && (
            <button
              className="lg:relative lg:w-[150px] lg:h-[150px]  lg:center lg:bg-primary-shadow lg:rounded-base hidden"
              onClick={triggerFileInput}
            >
              <i className="fa-solid fa-plus w-[32px] h-[32px] center text-xl text-primary border-[2px] border-primary rounded-full"></i>
            </button>
          )}
        </div>
        <div className="w-full flex flex-col items-center justify-center gap-y-2 lg:hidden ">
          {/* Hide the button when 5 images are uploaded */}
          {selectedImages.filter((img) => img).length < 5 && (
            <button
              className="w-full p-4 bg-primary rounded-base flex items-center justify-center gap-x-2"
              onClick={triggerFileInput}
            >
              <p className="font-poppins font-regular text-primary-bg text-base ">
                Pick Image
              </p>
            </button>
          )}
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handlePickImage}
        />
      </div>
    </div>
  );
};

export default AddImageBox;
