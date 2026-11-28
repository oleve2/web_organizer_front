

import React, { FC, useEffect, useState } from 'react';

// componnets
import BaseLayout from '@/components/layout/BaseLayout';


// assets
import galaxy from '@/assets/galaxy.jpg';
import squirtel from '@/assets/squirtel.jpeg';

// styles
import phs from './PageHome.module.css'

interface PageHomeProps {}

//
const PageHome:FC<PageHomeProps> = (props) => {
  const [pic, setPic] = useState(galaxy)

  useEffect( () => {
    document.title = "WA3: Home";
  },[])

  const changePic = () => {
    (pic === galaxy) ? setPic(squirtel) : setPic(galaxy);
  }

  return (<>
    <BaseLayout>
    
    <div className={phs.home_div}>
      <div className={phs.text_centered}>
        Главная ст<span onClick={changePic}>р</span>аница
      </div> 
      
      <div>
        <img className='text_centered home-img' src={pic} alt='pic' />
      </div>

    </div>

    </BaseLayout>
</>
  )
}

export default PageHome;
