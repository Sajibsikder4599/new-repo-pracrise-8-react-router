import React, { useEffect, useState } from 'react';

const Whistlist = () => {

    const [Whistlist,setWhistlist] = useState([]);
    const [sort, setSort] = useState("none");
    useEffect(()=>{
const saveList = JSON.parse(localStorage.getItem("wishlist"))
if(saveList) return setWhistlist(saveList);
    },[])


const handleSort = () => {
  if (sort === "price-asc") {
    return [...Whistlist].sort((a, b) => a.price - b.price);
  } else if (sort === "price-dec") {
    return [...Whistlist].sort((a, b) => b.price - a.price);
  } else {
    return Whistlist;
  }
}




  const handleRemove = (id)=>{


  const existData = JSON.parse(localStorage.getItem("wishlist"));


let updatList = existData.filter(p=>p.id !== id)

setWhistlist(updatList);

localStorage.setItem("wishlist", JSON.stringify(updatList));
 
}



    return (
      <div className="w-9/12 mx-auto">
        <div className="flex justify-between ">
          <h2 className="text-2xl font-bold my-5">
            All products <span>({Whistlist.length}) Products Found</span>
          </h2>

          <label className="form-control">
            <select
              className="select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="none">Sort by Price</option>
              <option value="price-asc">low-&gt;high</option>
              <option value="price-dec">High-&gt;Low</option>
            </select>
          </label>
        </div>

        {handleSort().map((p) => (
          <div className="card card-side bg-base-100 shadow-sm h-45 space-y-5 mt-5">
            <figure className="w-45">
              <img className="w-full" src={p.image} />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{p.name}</h2>
              <p>{p.description}</p>
              <p>price : ${p.price}</p>
              <div className="card-actions justify-end">
                <button
                  onClick={() => handleRemove(p.id)}
                  className="btn btn-primary"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
};

export default Whistlist;