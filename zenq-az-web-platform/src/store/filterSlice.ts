// filterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FilterState {
  selectedFilters: { [key: string]: string };
}

const initialState: FilterState = {
  selectedFilters: {}
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setSelectedFilter: (state, action: PayloadAction<{ category: string; value: string }>) => {
      const { category, value } = action.payload;
      state.selectedFilters[category] = value;
    },
    resetFilters: (state) => {
      state.selectedFilters = {}; // Reset selected filters to the initial state
    }
  }
});

export const { setSelectedFilter, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
