import ProductList from '../components/blocks/ProductList'
import Header from '../Header'
import ComponentUseState from '../components/ComponentUseState'
import SampleBlockUsestate from '../components/SampleBlockUseState'

export default function MainPage(){
    return(
        <div>
        <Header/>
        <h2>Главная страница</h2>
        <ProductList/>
        <ComponentUseState />
        
        </div>
    )
}