import React from 'react';
import { Link, useNavigate } from 'react-router';

const PlanCard = ({ allData }) => {

  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-3 gap-5">
      {allData.map((element) => (
        <div key={element.id} className="card bg-base-100 w-96 shadow-sm">
          <figure className="h-48">
            <img src={element.image} alt={element.title} />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{element.title}</h2>
            <p>{element.description}</p>
            <div className="card-actions justify-end">
              <Link
                
                state={allData}
                to={`/plant-details/${element.id}`}
                className="btn btn-primary"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
export default PlanCard;