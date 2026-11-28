import { FC, useEffect, useState } from "react";

import { fetchCelendarItemList } from "@/rtkstore/calendarReducer";
import { CalendarData } from "@/models/models";

// store
import { useSelector, useDispatch } from "react-redux"; 
import { AppDispatch, RootState } from "@/rtkstore/store";
import { actionsCalendRed, calDataEmpty } from "@/rtkstore/calendarReducer";

// components
import CalendarItemPopupCard from "./CalendarItemPopupCard";


// models
import { CalendarMode } from "@/models/models";


interface CalendarItemsTableProps {
  calendarListSearchString: string,
  funcChangeCSSValue: (val: string) => void,
  calendMode:  CalendarMode,
  doCloseEditCI: () => void,
}




const CalendarItemsTable:FC<CalendarItemsTableProps> = (props) => {
  const dispatch = useDispatch<AppDispatch>();  

  // store
  const {
    isCalendarFormActive,
  } = useSelector( (store: RootState) => ({
    isCalendarFormActive: store.calendarReducer.isCalendarFormActive,
  }))

  const [data, set_data] =  useState<CalendarData[]>([]);



  const openCalendItem = (id: number) => {
    const item = data.filter( (item) => item.id === id)[0]
    dispatch(actionsCalendRed.set_calendarItem(item)); 
    dispatch(actionsCalendRed.set_isCalendarFormActive(true));     
  }

  async function doWork() {
    let d = await fetchCelendarItemList();
    set_data(d);
  }


  /**/
  useEffect( () => {
    doWork();
  },[])



  return (
    <div>
      <h2>CalendarItemsTable</h2>
      
      <div>{props.calendarListSearchString}</div>
      <input 
        value={props.calendarListSearchString} 
        onChange={(e) => { props.funcChangeCSSValue(e.target.value) }}
      />       
      <br /><br />

      {/* форма календар. ивента */}
      { 
      isCalendarFormActive && (props.calendMode === CalendarMode.list)
      && <CalendarItemPopupCard 
        isCreateNew={false}
        header_text="Update CalendarItem"
        doClose={ () => {
          props.doCloseEditCI();
          doWork();
        }
      }
      /> 
      }

      <div>
        {/*JSON.stringify(data)*/}
        <table>
          <thead>
            <tr>
              <td className="tabHeader">id</td>
              <td className="tabHeader">date</td>
              <td className="tabHeader">name</td>
              <td className="tabHeader">time_from</td>
              <td className="tabHeader">time_to</td>
              <td className="tabHeader">status</td>
             </tr>
          </thead>

          <tbody>
            { data
              .filter( (item) => {
                return item.name.toLowerCase().includes(props.calendarListSearchString.toLowerCase()) 
                  || item.date.toLowerCase().includes(props.calendarListSearchString.toLowerCase())
                  || item.status.toString().toLowerCase().includes(props.calendarListSearchString.toLowerCase())
              })
              .map( (item) => {
                return <tr key={item.id}>
                <td className="tabBody">{item.id}</td>
                <td className="tabBody">{item.date}</td>
                <td className="tabBody">{item.name}</td>
                <td className="tabBody">{item.time_from}</td>
                <td className="tabBody">{item.time_to}</td>
                <td className="tabBody">{item.status}</td>
                <td>
                  <button className="button-control button-edit" onClick={ () => { openCalendItem(item.id) } }>open {item.id}</button>   
                </td>
                </tr>
            }) }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CalendarItemsTable;
