
import { FC, useState } from "react";
//import { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';


// components
import BaseLayout from "@/components/layout/BaseLayout";
import Kanban_Board from "@/components/kanban_board/Kanban_Board";
import KanbanEditSection from "@/components/kanban_board/KanbanEditSection";

// style
import kbp from './PageKanbanBoard.module.css';

// store
import { RootState, AppDispatch } from '@/rtkstore/store';
import { actionKanbanRed } from "@/rtkstore/kanbanReducer";

// models
import { KB_Board_D, KB_BoardSection_D, KB_Card_D } from "@/models/models";

const PageKanbanBoard: FC = () => {
    const dispatch = useDispatch<AppDispatch>();

    // ---------------------------------------------------------------

    // store
    const {
        isFormActive,
        editKBItem,
    } = useSelector( (store: RootState) => ({
        isFormActive:          store.kanbanReducer.isFormActive,
        editKBItem:            store.kanbanReducer.editKBItem,
    }))


    const toggleEditKBForm = () => {
        dispatch( actionKanbanRed.set_isFormActive(!isFormActive));
    }

    // ---------------------------------------------------------------
    const cards_sample: KB_Card_D[] = [
        {id: 'zzz1', position: 1, text: 'sample 1', board_id:'board1', boardsection_id: ''},
        {id: 'zzz2', position: 2, text: 'sample 2', board_id:'board1', boardsection_id: ''}
    ]
    const cards_b1_secToDo: KB_Card_D[] = [
        {id:'aaa1', position: 1, text: 'Выучить scala', board_id:'', boardsection_id: ''},
        {id:'aaa2', position: 2, text: 'Похудеть до менее 100 кг до конца лета', board_id:'', boardsection_id: ''},
        {id:'aaa3', position: 3, text: 'Съесть зефирку из ПГ', board_id:'', boardsection_id: ''},
    ]

    const sects_Board1: KB_BoardSection_D[] = [
        {id:'bbb1', parent_board_id: 1, position:1, name:'ToDo',    
            cards: cards_b1_secToDo},
        {id:'bbb2', parent_board_id: 1, position:2, name:'InProgress',    
            cards: cards_b1_secToDo},
        {id:'bbb3', parent_board_id: 1, position:3, name:'DoneOrWhut',    
            cards: cards_b1_secToDo},
    ]

    const sects_Board2: KB_BoardSection_D[] = [
        {id:'ccc1', parent_board_id: 2, position:1, name:'ToDo',    
            cards: cards_sample},
        {id:'ccc2', parent_board_id: 2, position:2, name:'InProgress',    
            cards: cards_b1_secToDo},
    ]

    const boards: KB_Board_D[] = [
        {
            id:'board1', 
            name: 'Доска 1', 
            is_active: true, 
            sections: sects_Board1,
            is_collapsed: false,
        },
        {
            id:'board2', 
            name: 'Обучение 1', 
            is_active: true, 
            sections: sects_Board2,
            is_collapsed: true,
        },
        {
            id:'board3', 
            name: 'Дела до конца года', 
            is_active: true, 
            sections: sects_Board2,
            is_collapsed: true,
        },
    ]


    return (<>
    <BaseLayout>
        <div className={kbp.kb_layout}>
            <h2>This is Kanban Board page</h2>

            { isFormActive && 
              <div className={kbp.divEdit_wrapper}>
                <div>
                    <div>Edit section</div>
                    <button onClick={toggleEditKBForm}>open {JSON.stringify(isFormActive)}</button>
                </div> 

                <KanbanEditSection />
            </div>            
            }


            <div className={kbp.boardsList}>
                {
                boards.map( (item) => {
                    return <Kanban_Board 
                        key={item.id} 
                        board_data={item}
                    />
                })
                }
            </div>
        </div>
    </BaseLayout>  
    </>)
}


export default PageKanbanBoard;
