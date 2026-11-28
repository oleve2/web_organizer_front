
import { FC } from "react";

// models
import { KB_Card_D } from "@/models/models";

// store
import { AppDispatch } from '@/rtkstore/store';
import { useDispatch } from 'react-redux';
import { actionKanbanRed } from "@/rtkstore/kanbanReducer";

// styles
import kb from './KB_Card.module.css';

interface KB_Card_props {
    data: KB_Card_D,
}

const KB_Card: FC<KB_Card_props> = (props) => {
    const dispatch = useDispatch<AppDispatch>();
    
    const cardPushToEditSection = (c: KB_Card_D) => {
        dispatch( actionKanbanRed.set_isFormActive(true) );
        dispatch( actionKanbanRed.set_editKBItem(c) );
        //console.log(c);
    }




    const d = props.data;
    return <div className={kb.kb_wrapper}>
        {/*JSON.stringify(props)*/}
        <div>#{d.id}</div>
        <div>{d.text}</div>
        
        <div 
            className={kb.btn_edit}
            onClick={() => { cardPushToEditSection(d) }}
        >
            edit
        </div>
    </div>
}

export default KB_Card;
