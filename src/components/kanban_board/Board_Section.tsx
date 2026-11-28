

import { FC } from "react";

import { KB_BoardSection_D } from "@/models/models";

// components
import KB_Card from "./KB_Card";

import s from './Board_Section.module.css'


interface Board_Section_props {
    data: KB_BoardSection_D
}



const Board_Section: FC<Board_Section_props> = (props) => {
    const d = props.data;
    
    /* 
    Скроее всего - отсортированный массив карточек должен приходить с бэка
    А что делать при изменении 
    */

    return (<div className={s.sect_wrapper}>
        <div>id:{d.id} / parent_board_id:{d.parent_board_id} / pos:{d.position}</div>
        <div>Name:{d.name}</div>
        <br />
        <div className={s.cardlist_wrapper}>
        {
            (d.cards !== null) || ((d.cards === 0))
            ? d.cards!.map( (c)  => {
                return <KB_Card 
                    key={c.id} 
                    data={c}
                />
            })
            : <>no cards for now ...</>
        }
        </div>

    {/*JSON.stringify(props.data)*/}
    </div>
    
    )
}

export default Board_Section;
