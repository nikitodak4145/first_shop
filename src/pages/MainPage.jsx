import ProductList from '../components/blocks/ProductList'
import Header from '../Header'
import ComponentUseState from '../components/ComponentUseState'
import SampleBlockUsestate from '../components/SampleBlockUseState'
import MyList from '../components/MyList'

export default function MainPage(){
    return(
        <div>
        <Header/>
        <ProductList/>
        <ComponentUseState />
        
        </div>
    )
}