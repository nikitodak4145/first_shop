import ProductList from '../components/blocks/ProductList'
import Header from '../Header'
import ComponentUseState from '../components/ComponentUseState'
import SampleBlockUsestate from '../components/SampleBlockUseState'
import MyList from '../components/MyList'

export default function MainPage(){
    return(
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <Header/>
            <ProductList/>
            <ComponentUseState />
        </div>
    )
}