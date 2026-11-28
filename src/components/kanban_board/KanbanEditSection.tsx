
import { FC } from "react"

// store
import { RootState,  } from '@/rtkstore/store';
import { useSelector, } from 'react-redux';
//import { actionKanbanRed } from "@/rtkstore/kanbanReducer";

const KanbanEditSection: FC = (props) => {
    // store
    const {
        isFormActive,
        editKBItem,
    } = useSelector( (store: RootState) => ({
        isFormActive:          store.kanbanReducer.isFormActive,
        editKBItem:            store.kanbanReducer.editKBItem,
    }))


    return <div>
    <div>KanbanEditSection</div> 
    <div>{JSON.stringify(isFormActive)}</div>
    <div>{JSON.stringify(editKBItem)}</div>
    </div>
}

export default KanbanEditSection;
