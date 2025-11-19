import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../../../../../store/store';
import Button from '../../../../../components/button';
import { setAccessToken } from '../../../../../store/loginSlice';

const OTPCodeInput: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userPhoneNumber = useSelector((state: RootState) => state.user.phoneNumber);
  const loginPhoneNumber = useSelector((state: RootState) => state.auth.phoneNumber);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [_isLoading, setIsLoading] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [otpCode, setOtpCode] = useState<string>('');
  const [accessToken, setAccessTokenState] = useState<string | null>(null);

  const {t} = useTranslation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    // Only allow numeric input
    const numericValue = value.replace(/\D/g, '');
    
    // Limit to 6 characters
    const truncatedValue = numericValue.slice(0, 6);
    
    setOtpCode(truncatedValue);
  };

  const handleConfirm = async () => {
    if (otpCode.length !== 6 || isNaN(+otpCode)) {
      setErrorMessage('Please enter a valid 6-digit code.');
      return;
    }
  
    setIsLoading(true);
    setErrorMessage(null);
  
    try {
      const phoneNumberToSend = loginPhoneNumber || userPhoneNumber;
  
      const response = await axios.post('https://zenq.az:8081/api/v1/zeng/auth/confirm', {
        phoneNumber: phoneNumberToSend,
        confirmCode: +otpCode,
      });
  
      const { access_token, refresh_token, user_id, user_group } = response.data;
  
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
      localStorage.setItem('user_id', user_id);
      localStorage.setItem('user_group', user_group);
  
      dispatch(setAccessToken(access_token));
      setAccessTokenState(access_token);
  
      console.log('Confirmation successful:', response.data);
  
      // Refresh the page twice
      let refreshCount = 0;
      const refreshInterval = setInterval(() => {
        if (refreshCount < 2) {
          window.location.reload();
          refreshCount++;
        } else {
          clearInterval(refreshInterval);
        }
      }, 100);
    } catch (error: any) {
      console.error('Confirmation failed:', error);
      const serverError = error.response?.data?.message;
      setErrorMessage(serverError || 'Failed to confirm the code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem('access_token', accessToken);
      dispatch(setAccessToken(accessToken));
      navigate('/');
    }
  }, [accessToken, dispatch, navigate]);

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <p className='w-full text-start font-poppins font-regulart text-lg text-brand-gray mb-4'>
        OTP code sent to {loginPhoneNumber || userPhoneNumber}
      </p>
      <div className="w-[90%] mb-4">
        <input
          type="tel"
          inputMode='numeric'
          autoComplete="one-time-code"
          className="w-full h-[60px] border-b-[1px] border-brand-black text-center font-poppins font-semibold text-brand-black text-4xl outline-none no-spinner lg:text-6xl"
          ref={inputRef}
          maxLength={6}
          value={otpCode}
          onChange={handleInputChange}
          placeholder={t("enterOTPCode")}
        />
      </div>
      {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      <Button 
        txtColor='white' 
        bgColor="primary" 
        btnTxt="confirm" 
        onClick={handleConfirm} 
      />
    </div>
  );
};

export default OTPCodeInput;