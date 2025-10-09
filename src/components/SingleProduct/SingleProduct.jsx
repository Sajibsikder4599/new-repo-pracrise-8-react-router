import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../Hook/useProduct';

const SingleProduct = () => {

    const params = useParams();
    const productData = useProducts();
    const { products,loading } = productData;
    const product = products.find(p => String(p.id) === params.id);

    if(loading) {return <p> Loading... </p> };


  const handlewhistlist = ()=>{
const existData = JSON.parse(localStorage.getItem("wishlist"));

 const gettData = Array.isArray(existData) ? existData : [];
let updatList = [];

if (gettData) {
  const isDuplicate = gettData.some((p) => p.id === product.id);

  if (isDuplicate) return alert("sorry vai");
  updatList = [...gettData, product];
} else {
  updatList.push(product);
}



    localStorage.setItem("wishlist", JSON.stringify(updatList));

    
  }

   
    return (
      <div className="w-9/12 mx-auto">
        <div className="card card-side bg-base-100 shadow-sm h-40 mt-5">
          <figure>
            <img  src={product.image} alt="Movie" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{product.name}</h2>
            <p>{product.description}</p>
            <p>Price :$ {product.price}</p>
            <div className="card-actions justify-end">
              <button onClick={handlewhistlist}  className="btn btn-primary">Add to Whistlist</button>
            </div>
          </div>
        </div>
      </div>
    );
};

export default SingleProduct;