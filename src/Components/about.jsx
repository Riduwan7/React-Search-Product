import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './about.css'

const About = () => {
  const { index } = useParams();
  const [product, setProduct] = useState({});
  const [mainImage, setMainImage] = useState('');

  const fetchData = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products");
      if (res) {
        const prod = res.data.products[index];
        setProduct(prod);
        setMainImage(prod.thumbnail);
      }
    } catch (error) {
      console.log("Error fetching product:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const changeImg = (img) => {
    setMainImage(img);
  };

  return (
    <>
      <div className="main">
        <div className="products">
          <div className="main-pro">
            <img src={mainImage} alt="" />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
          </div>
        </div>
        <div className="sub-main">
          <div className="sub">
            {product.images?.map((img, index) => (
              <img key={index}  className="image" src={img} alt="" onClick={() => changeImg(img)} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
