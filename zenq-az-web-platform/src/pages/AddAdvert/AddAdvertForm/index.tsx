import React, { useState, useEffect } from 'react'


import { useTranslation } from 'react-i18next';

const AdvertForm:React.FC = () => {

    const [firstName, setFirstName] = useState<string>('');
    const [lastName, setLastName] = useState<string>('');
    const [phoneNumber, setPhoneNumber] = useState<string>('(0');
    const [errorMessage, _setErrorMessage] = useState<string | null>(null);
    const [_isSmallScreen, setIsSmallScreen] = useState<boolean>(false);
  
    const {t} = useTranslation();

    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 1024);
    };
  
    useEffect(() => {
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      let input = e.target.value;
  
      // Automatically add closing parenthesis after area code
      if (input.startsWith('(0') && input.length === 4 && !input.includes(')')) {
        input = `${input})`;
      }
  
      // Allow user to type but only restrict invalid characters
      if (/^\(0\d*\)?\d*$/.test(input)) {
        setPhoneNumber(input);
      }
    };


  return (
    <div className='w-full center'>
        <div className='w-[90%] p-4 bg-white rounded-base center-col gap-y-4 '>
            <h1 className='w-full start font-poppins font-bold text-brand-black text-xl'>4) {t("stepFour")}</h1>
            <div className="w-[90%] center-col gap-y-4 rounded-base bg-white p-8 lg:w-[500px]">
                <div className="w-full start-col gap-y-2 mt-4">
                    <div className="w-full start-col gap-y-4">
                        <input
                        type="text"
                        className="bg-primary-shadow border p-2 rounded w-full outline-none lg:text-lg"
                        placeholder={t("firstName")}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        />
                        <input
                        type="text"
                        className=" bg-primary-shadow border p-2 rounded w-full outline-none lg:text-lg"
                        placeholder={t("lastName")}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        />
                        <input
                        type="text"
                        value={phoneNumber}
                        onChange={handlePhoneNumberChange}
                        pattern="\d*"
                        maxLength={12}
                        className=" bg-primary-shadow border p-2 rounded w-full outline-none lg:text-lg"
                        />
                    </div>
                </div>
                {errorMessage && <p className="text-red-500">{errorMessage}</p>}
                {/* <LinkButton
                txtColor='white'
                bgColor='primary'
                btnTxt={isLoading ? 'Registering...' : 'Send SMS Code'}
                onClick={handleRegister}
                goTo='otpconfirm'
                />
                <h1 className='font-poppins font-semibold text-lg text-brand-black'>Already have an account?</h1>
                <LinkButton goTo='login' btnTxt='Log in' bgColor='transparent' txtColor='brand-black' onClick={() => {}} /> */}
            </div>
        </div>
    </div>
  )
}

export default AdvertForm;