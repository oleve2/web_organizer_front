
import { FC, useState } from "react";
import { Link } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"


// store
import { logoutAndClearLS } from "@/rtkstore/authReducer";
import { RootState, AppDispatch } from '@/rtkstore/store';

// style
import n from './Navigation.module.css'

interface NavigationProps {
  isOpen: boolean,
}

//
const Navigation:FC<NavigationProps> = ({isOpen}) => {
  const dispatch = useDispatch<AppDispatch>();
  const storeLogin = useSelector( (store: RootState) => store.authReducer.login);

  
  const newMenu = [
    {name: 'Home', lnk: '/'},
    {name: 'Base', lnk: '/base'},
    {name: 'Base: new card', lnk: '/base/new'},
    {name: 'Activities', lnk: '/activities_manage'},
    {name: 'Analytics', lnk: '/analytics'},
    {name: 'UpDownload', lnk: '/updownload'},
    {name: 'D3JS Showcase', lnk: '/d3_showcase'},
    {name: 'Calendar', lnk: '/calendar'},
    {name: 'Task Planner', lnk: '/task_planner'},
    {name: 'Ping Pong Game', lnk: '/ping_pong_game'},
    {name: 'Kanban board', lnk: '/kanban_board'},
    //{name: '[Tests - under construction]', lnk: '/tests'},
  ]



  const doLogout = () => {
    dispatch( logoutAndClearLS({}) );
  }
  
  //
  return (
    <div className={n.nav_container}>
   
      
      { isOpen == true &&  
      <>
        { newMenu.map( (item) => (
          <div key={item.name} className={n.navbar_navitem}>
            <div>
              <Link to={item.lnk} style={{textDecoration: 'none', color: 'black'}}> {item.name} </Link>
            </div>
          </div>
        ))}

        <br></br>
        { 
          (storeLogin !== '') 
          ? <div className={n.nav_login_info}> 
              <div>logged as: {storeLogin}</div> 
            </div> 
          : <></> 
        }
        <br></br>
        <div className={n.logout_button} onClick={doLogout}>Logout</div>
      </>
      }

    </div>
  )
}

export default Navigation;
