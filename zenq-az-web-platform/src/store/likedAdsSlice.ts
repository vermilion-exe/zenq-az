import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Ad {
  id: string;
  imageUrls: string;
  price: string;
  brand: string;
  model: string;
  specs: string;
  condition: string;
  city: string;
  published: string;
  productCategoryName: string;
}

interface LikedAdsState {
  likedAds: Ad[];
}

// Constants
const LIKED_ADS_KEY = 'likedAds';

// Helper function to safely parse localStorage data
const getInitialLikedAds = (): Ad[] => {
  try {
    const storedAds = localStorage.getItem(LIKED_ADS_KEY);
    if (storedAds) {
      const parsedAds = JSON.parse(storedAds);
      // Validate that parsedAds is an array and matches the Ad interface
      if (Array.isArray(parsedAds)) {
        return parsedAds;
      }
    }
  } catch (error) {
    console.error("Failed to parse liked ads from localStorage:", error);
  }
  return [];
};

const initialState: LikedAdsState = {
  likedAds: getInitialLikedAds(),
};

const likedAdsSlice = createSlice({
  name: 'likedAds',
  initialState,
  reducers: {
    toggleLike: (state, action: PayloadAction<Ad>) => {
      const ad = action.payload;
      const existingAdIndex = state.likedAds.findIndex((item) => item.id === ad.id);

      if (existingAdIndex !== -1) {
        // Remove the ad if it already exists
        state.likedAds.splice(existingAdIndex, 1);
      } else {
        // Add the ad if it doesn't exist
        state.likedAds.push(ad);
      }

      // Save updated state to localStorage
      try {
        localStorage.setItem(LIKED_ADS_KEY, JSON.stringify(state.likedAds));
      } catch (error) {
        console.error("Failed to save liked ads to localStorage:", error);
      }
    },
  },
});

export const { toggleLike } = likedAdsSlice.actions;
export default likedAdsSlice.reducer;