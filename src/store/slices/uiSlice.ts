import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ==========================================
// UI State Interface
// ==========================================

interface UIState {
  sidebar: {
    isOpen: boolean;
    isPinned: boolean;
  };
  loading: {
    global: boolean;
  };
}

// ==========================================
// Initial State
// ==========================================

const initialState: UIState = {
  sidebar: {
    isOpen: true,
    isPinned: false,
  },
  loading: {
    global: false,
  },
};

// ==========================================
// UI Slice
// ==========================================

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Sidebar actions
    toggleSidebar: (state) => {
      state.sidebar.isOpen = !state.sidebar.isOpen;
    },
    
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebar.isOpen = action.payload;
    },
    
    setSidebarPinned: (state, action: PayloadAction<boolean>) => {
      state.sidebar.isPinned = action.payload;
    },
    
    // Loading actions
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.loading.global = action.payload;
    },
    
    // Reset UI state
    resetUIState: (state) => {
      state.sidebar = initialState.sidebar;
      state.loading = initialState.loading;
    },
  },
});

// ==========================================
// Export Actions and Reducer
// ==========================================

export const {
  toggleSidebar,
  setSidebarOpen,
  setSidebarPinned,
  setGlobalLoading,
  resetUIState,
} = uiSlice.actions;

export default uiSlice.reducer;
