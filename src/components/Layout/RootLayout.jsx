import React, { useState } from 'react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import {  Outlet, useNavigation } from 'react-router';
import LoaderSpiner from '../LoaderSpiner/LoaderSpiner';
import { createContext } from 'react';



export const CardContex = createContext({})

const RootLayout = () => {

const [card,setCard] = useState([])
  const navigation = useNavigation();
  console.log(navigation.state);
    return (
      <CardContex value={[card, setCard]}>
        <Navbar></Navbar>

        {navigation.state === "loading" ? (
          <LoaderSpiner></LoaderSpiner>
        ) : (
          <main className="min-h-[calc(100vh-285px)]">
            <Outlet></Outlet>
          </main>
        )}
        <Footer></Footer>
      </CardContex>
    );
};

export default RootLayout;