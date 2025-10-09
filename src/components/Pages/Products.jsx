import axios from 'axios';
import React from 'react';
import { use } from 'react';
import { Bar, BarChart, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';


const data = [
  {
    id: 101,
    name: "Rahim Khan",
    math: 85,
    english: 78,
    economics: 92,
  },
  {
    id: 102,
    name: "Shanta Akter",
    math: 75,
    english: 88,
    economics: 81,
  },
  {
    id: 103,
    name: "Karim Hossain",
    math: 90,
    english: 80,
    economics: 77,
  },
];

const marksData = axios.get("student.json");

const Products = () => {
    const marksAllData = use(marksData);
  

const studentDataMarks = marksAllData.data.map(studentData=>{
    const student = {
      id: studentData.id,
      name: studentData.name,
      economics: studentData.marks.econmics
    };

    return student
}) 
  console.log(studentDataMarks);

    return (
      <div>
        <LineChart width={500} height={300} data={data} accessibilityLayer>
          <XAxis dataKey={"name"}></XAxis>
          <YAxis ></YAxis>
          <Line dataKey={"math"}></Line>
        </LineChart>

       
      </div>
    );
};

export default Products;