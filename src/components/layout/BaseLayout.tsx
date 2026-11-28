
import { FC, useState } from "react";

// components
import Navigation from "@/components/layout/Navigation"

// images
import menuBlue from '@/assets/menu_blue.png';

// styles
import bls from './BaseLayout.module.css';

interface BaseLayoutProps {
    children?: React.ReactNode
}


const BaseLayout:FC<BaseLayoutProps> = (props) => {
    //
    const [isOpen, setisOpen] = useState<boolean>(false);
    const toggleDrawer = () => {
        setisOpen(!isOpen);
    }

    return (<>
    <div>
        <div>
            <img src={menuBlue} alt='logo' style={{width:'40px'}} onClick={() => {toggleDrawer()} } />
            <div style={{fontSize: '26px', marginLeft: '10px'}}>WebApp3</div>    
        </div>   
        <hr />
    </div>
    
    <div className={bls.children_div}>
        <Navigation isOpen={isOpen}/>
            
        {props.children}
    </div>
    </>
    )
}

export default BaseLayout;
