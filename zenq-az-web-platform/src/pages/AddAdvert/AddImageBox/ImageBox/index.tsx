import React from 'react';

interface ImageBoxProps {
  boxImg: string;
  importedImg: string;
}

const ImageBox: React.FC<ImageBoxProps> = ({ boxImg, importedImg }) => {
  return (
    <button className="w-[100px] h-[100px] bg-primary-shadow rounded-base flex items-center justify-center overflow-hidden relative lg:w-full lg:h-full">
      {/* Only render boxImg if it exists */}
      {boxImg && (
        <img
          src={boxImg}
          alt=""
          className="w-[50%] absolute -bottom-5 z-10"
        />
      )}
      {/* Only render importedImg if it exists */}
      {importedImg && (
        <img
          src={importedImg}
          alt=""
          className="w-full h-full rounded-base absolute z-10"
        />
      )}
    </button>
  );
};

export default ImageBox;
