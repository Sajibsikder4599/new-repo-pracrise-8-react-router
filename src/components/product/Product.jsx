import React from 'react';
import { Link } from 'react-router';

const Product = ({ product }) => {


const {name, category,image,material,price,description,id} = product;

  return (
    <div className="card bg-base-100  shadow-sm mt-5">
      <figure>
        <img className="h-60 w-full" src={image} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p> description :{description}</p>
        <p> price :{price}</p>

        <div className="card-actions justify-end">
          <Link to={`/product/${id}`} className="btn btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Product;