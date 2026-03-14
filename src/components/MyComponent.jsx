import MyElement from "./MyElement";
import SampleButton from "./SampleButton";

function MyComponent (){

    const name = 'Demo Name'
    const price = 122
    return(
        <div>
            <h2>Родительский компонент</h2>
            <h2>{name}</h2>
            <p>Цена: {price}$</p>
            <p>Цена со скидкой: {price * 0.5}$</p>
            <SampleButton Добавить в корзину/>
        </div>
    )
}
export default MyComponent