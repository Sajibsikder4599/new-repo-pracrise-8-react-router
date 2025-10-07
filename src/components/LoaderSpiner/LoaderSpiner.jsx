import React from 'react';
import { ClockLoader } from 'react-spinners';

const LoaderSpiner = () => {
    return (
      <div className=" flex justify-center items-center my-auto h-[calc(100vh-285px)]">
        <h3>Loading...</h3>
        
        <ClockLoader></ClockLoader>
      </div>
    );
};

export default LoaderSpiner;