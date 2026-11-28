import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";

import { RootState } from "./store"; 

// models
import { KB_Card_D } from '@/models/models';

interface KanbanState {
    isFormActive: boolean,
    editKBItem: KB_Card_D,
}

const initialState: KanbanState = {
    editKBItem: {id:'-', position:0, text: '', board_id:'_', boardsection_id: '_'},
    isFormActive: false,
}


const kanbanReducer = createSlice({
    name: 'kanbanReducer',
    initialState: initialState,
    reducers: {
      set_isFormActive(state, action: PayloadAction<boolean>) {
        state.isFormActive = action.payload;
      },  
      set_editKBItem(state, action: PayloadAction<KB_Card_D>) {
        state.editKBItem = action.payload;
      }
          
    },
})


export const actionKanbanRed = kanbanReducer.actions;
export default kanbanReducer.reducer;


// thunks

/*
export const fetchCalendarGrid = createAsyncThunk(
  'calendar/fetchCalendarGrid',
  async (obj: Object, thunkAPI) => {
    const appState = thunkAPI.getState() as RootState;
    let resp = await fetch(import.meta.env.VITE_BASE_URL + '/api/v1/calendar_grid_by_month', {
      method: 'POST',
      body: JSON.stringify({year_month: appState.calendarReducer.YearMonth})
    });
    let data: CalendarItemR[][] = await resp.json();
    //console.log('tags data=', data);
    thunkAPI.dispatch(actionsCalendRed.set_arrCalendarItems(data));
  }
)
*/


