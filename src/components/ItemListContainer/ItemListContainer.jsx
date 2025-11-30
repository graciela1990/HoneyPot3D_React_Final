
import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { useParams } from "react-router-dom";
import { getProducts } from "../../services/products";
import "./ItemListContainer.css"

export const ItemListContainer=  () => {
    const [products, setProducts] = useState([]);
    const {category} = useParams();

    {/*useEffect(() => {
        fetch("https://692581dc82b59600d723ec2d.mockapi.io/products")
        .then((res) => {
          if(!res.ok){
            throw new Error(" Hubo problemas al buscar productos ");
          }  
          return res.json();
        })
        .then((data) => {
            if(category)
            {
              setProducts(data.filter ((prod) => prod.category === category));
            }else{
              setProducts(data);
            }
            
        })
        .catch((err) => {console.log(err)
            
        });
    },[category]);*/}

    {useEffect(() => {
      getProducts(category)
      .then((data) => setProducts(data))
      .catch((err) => console.log(err))
    },[category])}
    
    return(
    <section>
        <h1>HoneyPot 3D</h1>
        <ItemList lista={products}/>
    </section>
    );
};




