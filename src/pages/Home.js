import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import React from 'react';
import axios from "axios";

import c1 from './images/c1.jpg';
import c2 from './images/c2.jpg'; 
import c3 from './images/c3.jpg';
import CD1 from './images/CD1.jpg';
import CD2 from './images/CD2.jpg';
import CD3 from './images/CD3.jpg';
import CD4 from './images/CD4.jpg';  
import card1 from './images/card1.jpg';  
import card2 from './images/card2.jpg';   
import card3 from './images/card3.jpg';   
import card4 from './images/card4.jpg';  

const fruits = [
  { name: 'Apple', img: CD1 },
  { name: 'Orange', img: CD2 },
  { name: 'Kiwi', img: CD3 },
  { name: 'Dragon Fruit', img: CD4 }
];

const juices = [
  { name: 'Tropical Tango', img: card1 },
  { name: 'Berry Carnival', img: card2 },
  { name: 'Citrus Storm', img: card3 },
  { name: 'Green Glow', img: card4 }
];

//Function to handle Add to Cart
const handleAddToCart = (itemName, category) => {
  axios.post("http://localhost:3001/add-to-cart", {
    name: itemName,
    category: category,
    quantity: 1
  })
  .then(res => {
    alert(res.data);
  })
  .catch(err => {
    console.error(err);
    alert("Error adding to cart!");
  });
};

const Home = () => {
  return (
    <div>
      {/* --- Carousel Section --- */}
      <div id="carouselExample" className="carousel slide container-fluid p-0">
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img src={c1} className="d-block w-100" alt="" style={{ height: '650px', objectFit: 'cover' }} />
            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="fw-bold text-light mb-3">Fresh, Juicy & Healthy</h1>
              <p className="lead mb-4">Get the best fruits straight from our farms!</p>
              <div>
                <button className="btn btn-success me-3">Shop Fruits</button>
                <button className="btn btn-outline-light">Explore More</button>
              </div>
            </div>
          </div>

          <div className="carousel-item">
            <img src={c2} className="d-block w-100" alt="" style={{ height: '650px', objectFit: 'cover' }} />
            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="fw-bold text-light mb-3">Taste the Freshness</h1>
              <p className="lead mb-4">Our fruits are hand-picked for quality and flavor.</p>
              <div>
                <button className="btn btn-warning me-3">Shop Juices</button>
                <button className="btn btn-outline-light">View Offers</button>
              </div>
            </div>
          </div>

          <div className="carousel-item">
            <img src={c3} className="d-block w-100" alt="" style={{ height: '650px', objectFit: 'cover' }} />
            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="fw-bold text-light mb-3">Nature in Every Sip</h1>
              <p className="lead mb-4">Enjoy fresh juices packed with natural goodness!</p>
              <div>
                <button className="btn btn-danger me-3">Order Now</button>
                <button className="btn btn-outline-light">Learn More</button>
              </div>
            </div>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* --- Fruits Section --- */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Fresh Fruits</h2>
        <div className="row text-center">
          {fruits.map((fruit, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card" style={{ width: '100%' }}>
                <img src={fruit.img} className="card-img-top" alt={fruit.name} style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body">
                  <h5 className="card-title">{fruit.name}</h5>
                  <p className="card-text">Hand-picked fresh farm fruits</p>
                  <button
                    className="btn btn-success"
                    onClick={() => handleAddToCart(fruit.name, "fruit")}
                  >
                    <i className="bi bi-cart-plus me-2"></i> Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Juices Section --- */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Fresh Juices</h2>
        <div className="row text-center">
          {juices.map((juice, index) => (
            <div className="col-md-3 mb-4" key={index}>
              <div className="card" style={{ width: '100%' }}>
                <img src={juice.img} className="card-img-top" alt={juice.name} style={{ height: '200px', objectFit: 'cover' }} />
                <div className="card-body">
                  <h5 className="card-title">{juice.name}</h5>
                  <p className="card-text">From farm to bottle — freshness unlocked!</p>
                  <button
                    className="btn btn-success"
                    onClick={() => handleAddToCart(juice.name, "juice")}
                  >
                    <i className="bi bi-cart-plus me-2"></i> Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))} 
        </div>
      </div>

      {/* --- Footer --- */}
      <footer className="bg-dark text-light pt-5 pb-4 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <h5>About Us</h5>
              <p>
                Fresh Fruits Store offers the highest quality hand-picked fruits
                directly from farms. We ensure freshness, nutrition, and fast delivery.
              </p>
            </div>

            <div className="col-md-3">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="Home" className="footer-link text-light">Home</a></li>
                <li><a href="Shop" className="footer-link text-light">Shop</a></li>
                <li><a href="Offers" className="footer-link text-light">Offers</a></li>
                <li><a href="FAQ" className="footer-link text-light">FAQ</a></li>
              </ul>
            </div>

            <div className="col-md-3">
              <h5>Contact Us</h5>
              <p>Email: support@freshfruits.com</p>
              <p>Phone: +91 98765 43210</p>
              <p>Address: 123 Fruit Lane, Farm City, India</p>
            </div>

            <div className="col-md-3">
              <h5>Follow Us</h5>
              <a href="#" className="footer-link text-light d-block mb-1">
                <i className="bi bi-facebook me-2"></i>Facebook
              </a>
              <a href="#" className="footer-link text-light d-block mb-1">
                <i className="bi bi-instagram me-2"></i>Instagram
              </a>
              <a href="#" className="footer-link text-light d-block">
                <i className="bi bi-twitter me-2"></i>Twitter
              </a>
            </div>
          </div>

          <hr className="bg-light my-4" />

          <div className="text-center">
            <p className="mb-0">© 2025 Fresh Fruits Store. All rights reserved.</p>
          </div>
        </div>

        <style>{`
          .footer-link {
            text-decoration: none !important;
            transition: color 0.3s;
          }
          .footer-link:hover {
            color: #ffc107 !important;
            text-decoration: none !important;
          }
        `}</style>
      </footer>
    </div>
  );
};

export default Home;
