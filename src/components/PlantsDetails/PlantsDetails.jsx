import { use } from "react";

import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLoaderData, useLocation, useParams } from "react-router";
import { useContext } from "react";

import { CardContex } from "../Layout/RootLayout";
const PlantsDetails = () => {
  // let params = useParams();
  // console.log(params.id);
  // const [plat, setPlant] = useState({});

  // const data = axios.get(
  //   `https://openapi.programming-hero.com/api/plant/${params.id}`
  // );

  // const singlePlant = use(data);
  // console.log(singlePlant);

  // useEffect(() => {
  //   const data = axios
  //     .get(`https://openapi.programming-hero.com/api/plant/${params.id}`)
  //     .then((res) => {
  //       setPlant(res.data.plants);
  //     });
  // }, [params.id]);

const data = useLoaderData()

const location = useLocation();
console.log(location)
const [card,setCard] = useContext(CardContex)


  const { id, name, description, catagory, price, image, title } =
    data.data.plants;
  return (
    <div key={id} className="card bg-base-100 w-96 shadow-sm">
      <figure className="h-48">
        <img src={image} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p>{description}</p>
        <div className="card-actions justify-end">
          <button onClick={() => setCard(pre=>[...pre,location.state])} className="btn btn-primary">
            Add to Card
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantsDetails;
