import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setPhoneNumberInput } from '../../../store/userSlice';
import GoBackHeader from '../../../components/goback-header';
import Banner from '../../../components/banner';
import LinkButton from '../../../components/link-button';
import { useTranslation } from 'react-i18next';

const Registration: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('994');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const { t } = useTranslation();

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters

    // Ensure the input starts with '994'
    if (!input.startsWith('994')) {
      input = '994' + input.slice(3);
    }

    // Limit the total length to 12 characters
    if (input.length > 12) {
      input = input.slice(0, 12);
    }

    setPhoneNumber(input);

    // Validate the phone number format
    if (input.length !== 12 || !/^994\d{9}$/.test(input)) {
      setPhoneError('Phone number must be in the format 994XXXXXXXXX');
    } else {
      setPhoneError(null);
    }
  };

  const handleRegister = async () => {
    if (!firstName.trim() || !lastName.trim() || phoneNumber.length !== 12 || phoneError) {
      alert('Please fill in all fields with valid data.');
      return;
    }

    dispatch(setPhoneNumberInput(phoneNumber));
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await axios.post('https://zenq.az:8081/api/v1/zeng/auth/register', {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        phoneNumber,
      });

      console.log('User registered successfully:', response.data);
      navigate('/otpconfirm');
    } catch (error: any) {
      console.error('Registration failed:', error);
      const serverError = error.response?.data?.message;
      setErrorMessage(serverError || 'Registration failed. Please try again.');
      alert(serverError || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {isSmallScreen ? (
        <GoBackHeader pageHeader='Sign Up' displayBtn={false} btnTxt='' />
      ) : (
        <Banner />
      )}
      <div className="w-[90%] flex flex-col items-center justify-center gap-y-4 rounded-base bg-white absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 p-8 lg:w-[500px]">
        <div className="w-full flex flex-col items-start justify-start gap-y-2 mt-4">
          <div className="w-full start-col gap-y-4">
            <input
              type="text"
              className="border p-2 rounded w-full outline-none lg:text-lg"
              placeholder={t("firstName")}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              className="border p-2 rounded w-full outline-none lg:text-lg"
              placeholder={t("lastName")}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <input
              type="text"
              value={phoneNumber}
              onChange={handlePhoneNumberChange}
              maxLength={12}
              className="border p-2 rounded w-full outline-none lg:text-lg"
              placeholder="994XXXXXXXXX"
            />
            {phoneError && <p className="text-red-500 text-sm">{phoneError}</p>}
          </div>
        </div>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        <LinkButton
          txtColor='white'
          bgColor='primary'
          btnTxt={isLoading ? t('registering') : t('sendSmsCode')}
          onClick={handleRegister}
          goTo='otpconfirm'
        />
      </div>
    </div>
  );
};

export default Registration;