
import { FC, useState } from "react";

// components
import Board_Section from "./Board_Section";

// models
import { KB_Board_D } from "@/models/models";

// styles
import b from './Kanban_Board.module.css'


interface Kanban_Board_props {
    board_data: KB_Board_D
}

/* 
Как реализовать drag and drop "правильно" (?)
https://marmelab.com/blog/2026/01/15/building-a-kanban-board-with-shadcn.html

https://habr.com/ru/articles/1032830/
https://react-dnd.github.io/react-dnd/docs/tutorial

*/



const Kanban_Board: FC<Kanban_Board_props> = (props) => {
    const bd = props.board_data;

    const [iscollapsed, set_iscollapsed] = useState<boolean>(bd.is_collapsed);


    return (
    <div className={b.boardframe}>
        <div>
            id:#{props.board_data.id} / {JSON.stringify(props.board_data.is_active)}  /  
            <button 
                onClick={ () => {set_iscollapsed(!iscollapsed) } }
            >collapse: {JSON.stringify(iscollapsed)} 
            </button>
        </div>
    
        <div>Name: {props.board_data.name}</div>
    
        { 
        !iscollapsed && 
        <div className={b.boardsections_wrapper}>
            { 
            (bd.sections!.length > 0)
            ? bd.sections!.map( (s) => {
                return <Board_Section 
                    key={s.id} 
                    data={s}
                />
            })
            : <></>
            }
        </div>
        }
    </div>
    )
}

export default Kanban_Board;
