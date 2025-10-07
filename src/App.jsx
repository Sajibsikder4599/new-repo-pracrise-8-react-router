

import { useLoaderData } from "react-router";
import './App.css'
import Navbar from './components/Navbar/Navbar';

import Footer from './components/Footer/Footer';
import PlanCard from './components/PlantCard/PlanCard';



// const userPromise = axios.get("https://openapi.programming-hero.com/api/plants"
// );

function App() {
// const marksData = use(userPromise);
// console.log(marksData.data.plants)
// const allData = marksData.data.plants;


 const  records  = useLoaderData();



 const allData = records.plants;

  return (
    <>
      <div className="mx-auto">
        <PlanCard allData={allData}></PlanCard>
      </div>
    </>
  );
}

export default App
