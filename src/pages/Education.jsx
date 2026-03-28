import MyComponent from "../components/MyComponent"
import SampleBlock from "../components/SampleBlock"
import ComponentUseState from "../components/ComponentUseState"
import SampleBlockUsestate from "../components/SampleBlock"
import Counter from "../components/ui/Counter"
import MyList from "../components/MyList"
import FirstCond from "../components/FirstCond"

export default function Education(){
    return(
        <div className="flex flex-col gap-10">
            <h1>Обучающая страница</h1>
            <MyComponent />
            <SampleBlock
            title={'Заголовок'}
            description={'Описание'}
            />

            <ComponentUseState />
            <SampleBlockUsestate />
            <Counter />
            <MyList />
            <FirstCond />
            
            

        </div>
        
    )
}