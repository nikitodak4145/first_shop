import App from "../App"
import {Link} from 'react-router-dom'
import { useEffect, useState } from "react"
import { useParams } from 'react-router-dom'


export default function ProductPage(){
    const params = useParams()
    const [productData, setProductData] = useState([])

    useEffect(()=>{
        fetch("https://69f2147bb15130b9735280c3.mockapi.io/products/" + params.id)
        .then((res)=>res.json())
        .then((data)=>{
            console.log(data)
            setProductData(data)  
        })

    }, [params.id]) 

    return(
        <div>
            <h1>Товар</h1>
            <p>Товар {params.id}</p>
            <p>Название: {productData.title}</p>
            <p>Цена: {productData.price}</p>
            <p>Скидка: {productData.discount}</p>
        </div>
    )
}