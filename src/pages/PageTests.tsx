import React, { FC, useRef } from "react";
import Draggable from "react-draggable";

// components
import TestCard from "@/components/test_components/TestCard";
import BaseLayout from '@/components/layout/BaseLayout';

const PageTests:FC = (props) => {
  const params = [
    {x: 0, y: 0, name:"0-0 zero ground"},
    {x: 150, y: 50, name:"150-50 drag me baby"},
    {x: 300, y: 300, name:"300-300 second MF"},
  ]


  return ( <>
    <BaseLayout>

    <div>
      <div>PageTests</div>

      <div style={{border:"1px solid blue", position:'relative'}}>
        { params.map( (item, index) => {
        return <TestCard key={index} 
          name={item.name} 
          xstart={item.x} 
          ystart={item.y}
        />
        }) }
      </div>
    </div>
    </BaseLayout>
  </>
  )
}

export default PageTests;
