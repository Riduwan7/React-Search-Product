import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './homepage.css';
import Navbars from "./navbar";

const Homepage = () => {
  const [data, setdata] = useState([]);
  const [input, setInput] = useState("");
  const [filteredData, setFilterArray] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [error, setError] = useState('');
  const [truue, setTrue] = useState(false);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products");
      if (res) {
        setdata(res.data.products);
        setFilterArray(res.data.products); 
      }
    } catch (err) {
      setError("Network Error. Please check your internet connection.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const search = () => {
    if (input.trim() === "") {
      setFilterArray(data);
      setSearchInput("");
      setTrue(false);
      return;
    }

    const filtered = data.filter((pro) =>
      pro.title.toLowerCase().includes(input.toLowerCase())
    );

    if (filtered.length > 0) {
      setFilterArray(filtered);
      setTrue(true);
      setSearchInput("");
    } else {
      setFilterArray([]);
      setTrue(true);
      setSearchInput("No data found!");
    }

    setInput("");
  };

  return (
    <>
      <div><h1>HOMEPAGE</h1>
        <nav className="navbar">
            {<Navbars setInput={setInput} />}
          <div className="productsheading">
            <h1>PRODUCTS</h1>
          </div>
          <div className="searchDiv">
            {/* <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter products..." /> */}
            <button onClick={search}>Search</button>
          </div>
        </nav>

        <div className="main">
          {filteredData.length > 0 ? (
            filteredData.map((val, index) => (
              <div key={index}  className="card"   onClick={() => navigate(`/about/${index}`)}  >
                <img src={val.thumbnail} alt="" />
                <h3>{val.title}</h3>
                <h4>Price: {val.price}</h4>
                <h4>Rating: {val.rating}</h4>
              </div>
            ))
          ) : (
            <h1>{searchInput}</h1>
          )}

          <div>{error}</div>
        </div>
      </div>
    </>
  );
};

export default Homepage;
