import './App.css'
import {Button} from "./components/Button.tsx";


function App() {
    const button1Foo = (subscriber: string,age:number,address:string) => {
        console.log(subscriber,age,address)
    }
    const button2Foo = (subscriber: string) => {
        console.log(subscriber)
    }
    const button3Foo = ()=>{
        console.log('Im stupid button!')
    }
    return (
        <div className="app">
            {/*<button>MyYouTubeChanel-1</button>*/}
            {/*<button>MyYouTubeChanel-2</button>*/}
            <Button name="MyYouTubeChanel-1" callBack={() => button1Foo("Im Vasya!",22,"live in Minsk")}/>
            <Button name="MyYouTubeChanel-2" callBack={() => button2Foo("Im Ivan!")}/>
            <Button name="Stupid Button" callBack={button3Foo}/>
        </div>
    )
}

export default App
