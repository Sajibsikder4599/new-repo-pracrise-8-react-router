import React, { useState } from 'react';
import useProducts from '../Hook/useProduct';
import { NavLink } from 'react-router';

const AllProducts = () => {

    const { products } = useProducts();
    const [search,setSearch] =useState('');
    
    const term = search.trim().toLocaleLowerCase();

    const searchedProducts = term
      ? products.filter((product) =>
          product.name.trim().toLocaleLowerCase().includes(term)
        )
      : products;

      console.log(searchedProducts);


    return (
      <div className="w-11/12 mx-auto">
        <div className="flex justify-between">
          <h2 className="text-2xl font-bold my-5">
            All products <span>({searchedProducts.length}) Products Found</span>
          </h2>

          <label className="input mt-5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              required
              placeholder="Search"
            />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">
          {searchedProducts.length > 0
            ? searchedProducts.map((product) => (
                <div className="">
                  <div className="card bg-base-100  shadow-sm mt-5 ">
                    <figure>
                      <img className="h-60 w-full" src={product.image} />
                    </figure>
                    <div className="card-body">
                      <h2 className="card-title">{product.name}</h2>
                      <p> description :{product.description}</p>
                      <p> price :{product.price}</p>

                      <div className="card-actions justify-end">
                        <NavLink
                          to={`/product/${product.id}`} 
                          className="btn btn-primary"
                        >
                          view Details
                        </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : products.map((product) => (
                <div className="">
                  <div className="card bg-base-100  shadow-sm mt-5 ">
                    <figure>
                      <img className="h-60 w-full" src={product.image} />
                    </figure>
                    <div className="card-body">
                      <h2 className="card-title">{product.name}</h2>
                      <p> description :{product.description}</p>
                      <p> price :{product.price}</p>

                      <div className="card-actions justify-end">
                        <button className="btn btn-primary">Buy Now</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    );
};

export default AllProducts;