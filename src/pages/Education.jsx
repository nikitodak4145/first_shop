import MyComponent from "../components/MyComponent"
import SampleBlock from "../components/SampleBlock"
import ProductList from "../components/ProductList"
import ComponentUseState from "../components/ComponentUseState"
import SampleBlockUsestate from "../components/SampleBlock"
import Counter from "../components/Counter"
import MyList from "../components/MyList"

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
            
            

        </div>
        
    )
}