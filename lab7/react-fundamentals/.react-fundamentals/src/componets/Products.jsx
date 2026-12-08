import React from 'react'

const Products = () => {
    const [producst,setProducts]=useState([]);
    const loadProducts =async()=>{
        try{
            const res=await fetch("https://dummyjson.com/products")
            const data = await res.json();
            setProducts(data);
            console.log(data);

        }catch(error){
            console.log("Error:",error);
        }
    }
    useEffect(()=>{
        loadProducts();
    },[])
  return (
    <div>Products</div>
  )
}

export default Products

