import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Banner from '../../../components/banner';
import GoBackHeader from '../../../components/goback-header';
import Button from '../../../components/button';
import { RootState } from '../../../store/store';
import { setPhoneNumber, setAccessToken } from '../../../store/loginSlice';

const Login: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const phoneNumber = useSelector((state: RootState) => state.auth.phoneNumber);

  const [isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number>(0);
  const [isInputDisabled, setIsInputDisabled] = useState<boolean>(false);

  const handleResize = () => {
    setIsSmallScreen(window.innerWidth < 1024);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0 && isInputDisabled) {
      setIsInputDisabled(false);
      setErrorMessage(null);
    }
    return () => clearTimeout(timer);
  }, [countdown, isInputDisabled]);

  const startCountdown = () => {
    setCountdown(60); // 1 minute = 60 seconds
    setIsInputDisabled(true);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isInputDisabled) return;
    
    let inputValue = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
  
    // Remove the leading '0' if it exists
    if (inputValue.startsWith('0')) {
      inputValue = inputValue.substring(1);
    }
  
    const formattedNumber = inputValue.startsWith('994') 
      ? inputValue 
      : `994${inputValue}`;
  
    if (formattedNumber.length <= 15) { // Limit the length of the phone number
      dispatch(setPhoneNumber(formattedNumber));
    }
  };

  const handleLogin = async () => {
    if (isInputDisabled) return;
    
    if (!phoneNumber || phoneNumber.length < 12) {
      setErrorMessage(t('enterValidNum'));
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await axios.post(
        'https://zenq.az:8081/api/v1/zeng/auth/authenticate',
        { phoneNumber },
        { headers: { 'Content-Type': 'application/json' } }
      );

      console.log('Login successful:', response.data);
      dispatch(setAccessToken(response.data.access_token));
      navigate('/otpconfirm', { state: { phoneNumber } });
      localStorage.setItem('access_token', response.data.access_token);
    } catch (error: any) {
      console.error('Login failed:', error);
      setErrorMessage(error.response?.data?.message || t('loginFailed'));
      startCountdown();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className=''>
      {isSmallScreen ? (
        <GoBackHeader pageHeader='Login' displayBtn={false} btnTxt='' onBack={() => {navigate('/')}} />
      ) : (
        <Banner />
      )}
      <div className='w-[90%] start-col gap-y-4 rounded-base bg-white absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 p-8 lg:w-[500px]'>
        <input
          className={`border p-2 rounded w-full outline-none lg:text-lg ${isInputDisabled ? 'bg-gray-100 cursor-not-allowed' : ''}`}
          type='tel'
          inputMode='numeric'
          placeholder={t('phoneNumberPlaceHolder')}
          value={phoneNumber.replace('994', '')}
          onChange={handleInputChange}
          disabled={isInputDisabled}
        />
        {errorMessage && (
           <p className='text-red-500'>{errorMessage} {isInputDisabled && `(${t("wait")}: ${countdown} ${t("seconds")})`}</p>  
        )}
        <Button
          txtColor='white'
          bgColor={isInputDisabled ? 'gray' : 'primary'}
          btnTxt={
            isLoading ? t('logInProcess') : 
            isInputDisabled ? t('pleaseWait') : t('logIn')
          }
          onClick={handleLogin}
        />
      </div>
    </div>
  );
};

export default Login;