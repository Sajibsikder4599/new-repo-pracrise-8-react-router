import React from 'react';
import { Link, useLoaderData } from 'react-router';
import Product from '../product/Product';
import useProducts from '../Hook/useProduct';

const Home = () => {

    // const products = useLoaderData();

    const {products,loading,error}= useProducts();
   const sliceProductrs = products.slice(0,6)


    
    return (
      <div className="w-11/12 mx-auto">
        <div className="flex justify-between py-10 ">
          <h2 className="font-bold text-xl ">Feature Product</h2>
          <Link to="/allproducts" className="font-semibold btn btn-primary">
            See All Products
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5  md:grid-cols-2 lg:grid-cols-3 ">
          {sliceProductrs.map((product) => (
            <Product product={product} key={product.id}></Product>
          ))}
        </div>
      </div>
    );
};

export default Home;