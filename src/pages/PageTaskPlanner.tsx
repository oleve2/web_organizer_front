import { FC, useState } from "react";


// components
import BaseLayout from '@/components/layout/BaseLayout';
import TPTanel from "@/components/taskplanner/TPPanel";

interface PageTaskPlannerProps {}

const PageTaskPlanner:FC<PageTaskPlannerProps> = (props) => {


  return (
    <>
    <BaseLayout>

    <div>
      <TPTanel />
    </div>  
    </BaseLayout>
    </>
  )
}

export default PageTaskPlanner;
