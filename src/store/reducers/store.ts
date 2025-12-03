import { ThunkDispatch, UnknownAction, combineReducers, configureStore } from '@reduxjs/toolkit'
import data from './data'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import authReducer from '../slices/authSlice'
import uiReducer from '../slices/uiSlice'
import wizardReducer from '../slices/wizardSlice'
import candidateReducer from '../slices/candidateSlice'

const rootReducer = combineReducers({
    data,
    auth: authReducer,
    ui: uiReducer,
    wizard: wizardReducer,
    candidate: candidateReducer,
});

export const store = configureStore({
    reducer: rootReducer,
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = ThunkDispatch<RootState, any, UnknownAction>

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
