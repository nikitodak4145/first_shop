import MyComponent from "../components/MyComponent"
import SampleBlock from "../components/SampleBlock"
import ComponentUseState from "../components/ComponentUseState"
import SampleBlockUsestate from "../components/SampleBlock"
import Counter from "../components/ui/Counter"
import MyList from "../components/MyList"
import FirstCond from "../components/FirstCond"
import OnChangeComp from "../components/OnChangeComp"
import { useEffect } from "react"
import TestForm from "../components/TestForm"
    


export default function Education(){
    useEffect(()=> {
        console.log('Страница Education загрузилась');
    }, [])
    return(
        <div className="flex flex-col gap-10">
            <h1>Обучающая страница</h1>
            <TestForm />
            <MyComponent />
            <SampleBlock
            title={'Заголовок'}
            description={'Описание'}
            />

            <ComponentUseState />
            <SampleBlockUsestate />
            <Counter />
            
            <FirstCond />
            <OnChangeComp />
            
            

        </div>
        
    )
}