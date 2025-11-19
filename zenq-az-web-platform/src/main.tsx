import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Tablets from './pages/Tablets/index.tsx';
import Laptops from './pages/Laptops/index.tsx';
import SIMCards from './pages/SIMCards/index.tsx';
import Accessories from './pages/Accessories/index.tsx';
import ShopsServices from './pages/ShopServices/index.tsx';
import TodayAdverts from './pages/todayAdverts/index.tsx';
import TodayTablets from './pages/TodayTablets/todayTablets.tsx';
import TodaySIM from './pages/TodaySIM/todaySIM.tsx';
import TodayAcc from './pages/TodayAcc/todayAcc.tsx';
import AddAdvert from './pages/AddAdvert';
import Filters from './pages/Filters';
import TabletsFilters from './components/filters/tablets-filters/index.tsx';
import SearchPage from './pages/Search/index.tsx';
import PhonePreview from './pages/PhonePreview/index.tsx';
import LikedPage from './pages/Liked/index.tsx';
import SignUp from './pages/Profile/SignUp';
import Registration from './pages/Profile/Registration';
import Login from './pages/Profile/Login/index.tsx';
import OTPConfirm from './pages/Profile/OTPConfirm/index.tsx';
import UserProfile from './pages/Profile/UserProfile/index.tsx';
import SettingsPage from './pages/Settings/index.tsx';
import AboutUs from './pages/AboutUs/index.tsx';
import TermsConditionsCard from './components/termsConditions/termsConditionsCard/index.tsx';
import AdminPanel from './pages/AdminPanel/index.tsx';
import RequestPreview from './pages/AdminPanel/RequestPreview/index.tsx';
import './index.css';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import {Provider} from 'react-redux';
import {store} from './store/store.ts';
import './libraries/LangSupport/i18n';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/tablets',
    element: <Tablets />,
  },
  {
    path: '/laptops',
    element: <Laptops />,
  },
  {
    path: '/simCards',
    element: <SIMCards />,
  },
  {
    path: '/accessories',
    element: <Accessories />,
  },
  {
    path: '/shopsServices',
    element: <ShopsServices />,
  },
  {
    path: '/todayAdverts',
    element: <TodayAdverts />,
  },
  {
    path: '/todayAcc',
    element: <TodayAcc />,
  },
  {
    path: '/todayTablets',
    element: <TodayTablets />,
  },
  {
    path: '/todaySIM',
    element: <TodaySIM />,
  },
  {
    path: '/addAdvert',
    element: <AddAdvert />,
  },
  {
    path: '/filters',
    element: <Filters />,
  },
  {
    path: '/tabletsfilters',
    element: <TabletsFilters />,
  },
  {
    path: '/phone-preview/:productCategory/:id',
    element: <PhonePreview />,
  },
  {
    path: '/search',
    element: <SearchPage />,
  },
  {
    path: '/likedPage',
    element: <LikedPage />,
  },
  {
    path: '/signUp',
    element: <SignUp />,
  },
  {
    path: '/registration',
    element: <Registration />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/otpConfirm',
    element: <OTPConfirm />,
  },
  {
    path: '/userProfile',
    element: <UserProfile />,
  },
  {
    path: '/settingsPage',
    element: <SettingsPage />,
  },
  {
    path: '/aboutUs',
    element: <AboutUs />,
  },
  {
    path: '/termsConditionsCard',
    element: <TermsConditionsCard />,
  },
  {
    path: '/adminPanel',
    element: <AdminPanel />,
  },
  {
    path: '/requestPreview',
    element: <RequestPreview />,
  },
]);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
