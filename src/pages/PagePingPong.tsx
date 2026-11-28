import { FC } from "react";

//components
import BaseLayout from '@/components/layout/BaseLayout';

const PagePingPong: FC = (props) => {
    return ( <>
    <BaseLayout>
    
    <div>
    <div>Page PingPongGame</div>    
    <p>https://www.dhiwise.com/post/designing-stunning-artwork-with-react-canvas-draw</p>
    <p>https://embiem.github.io/react-canvas-draw/</p>
    <p>https://golangbot.com/go-websocket-server/</p>
    <canvas></canvas>
    </div>
    </BaseLayout>
    </> )
}

export default PagePingPong;

