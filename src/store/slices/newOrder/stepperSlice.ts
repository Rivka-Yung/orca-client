// src/app/slices/stepperSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';


interface StepperState {
    currentStep: number;
    isStepComplete: { [key: number]: boolean };
}


const initialState: StepperState = {
    currentStep: 1,
    isStepComplete: {
        1: false,
        2: false,
    },
};

export const stepperSlice = createSlice({
    name: 'stepper',
    initialState,
    reducers: {

        goToNextStep: (state) => {
            if (state.currentStep < 3) {
                state.currentStep += 1;
            }
        },
   
        goToPreviousStep: (state) => {
            if (state.currentStep > 1) {
                state.currentStep -= 1;
            }
        },
       
        goToStep: (state, action: PayloadAction<number>) => {
            state.currentStep = action.payload;
        },
        
        setStepCompletion: (state, action: PayloadAction<{ step: number; isComplete: boolean }>) => {
            const { step, isComplete } = action.payload;
            state.isStepComplete[step] = isComplete;
        },
       
        resetStepper: () => initialState,
    },
});


export const {
    goToNextStep,
    goToPreviousStep,
    goToStep,
    setStepCompletion,
    resetStepper,
} = stepperSlice.actions;


export const selectCurrentStep = (state: RootState) => state.stepper.currentStep;
export const selectIsStepComplete = (state: RootState) => state.stepper.isStepComplete;


export default stepperSlice.reducer;