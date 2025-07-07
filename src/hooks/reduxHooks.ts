// src/hooks/reduxHooks.ts

import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';


import type { RootState, AppDispatch } from '../store/store';

// This file defines custom hooks for using Redux in a TypeScript environment.
export const useAppDispatch: () => AppDispatch = useDispatch;


export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;