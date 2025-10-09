import './Product.css';

import CD1 from './images/CD1.jpg';
import CD2 from './images/CD2.jpg';
import CD3 from './images/CD3.jpg';
import CD4 from './images/CD4.jpg';
import CD6 from './images/CD6.jpg';
import CD7 from './images/CD7.jpg';
import CD8 from './images/CD8.jpg';
import CD5 from './images/CD5.jpg';

import juice1 from './images/juice1.jpg';
import card1 from './images/card1.jpg';
import juice3 from './images/juice3.jpg';
import juice4 from './images/juice4.jpg';
import juice5 from './images/juice5.png';
import juice6 from './images/juice6.jpg';
import juice7 from './images/juice7.jpg';
import juice8 from './images/juice8.jpg';


const Product=()=>{
    return(
  <div>
    <center style={{ fontSize: '30px', marginTop: '20px', textAlign: 'center'}}>FRESH FRUITS</center>    
    <div className="mt-5 ms-5">
      <div className="container mt-4">
  <div className="row justify-content-space-evenly">
    <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD5} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">GUAVA <span style={{color:'red'}}>$35</span></h5>
          <p className="card-text">Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>

    <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD6} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">MANGO <span style={{color:'red'}}>$40</span> </h5>
          <p className="card-text">Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD7} className="card-img-top" alt="Mango"  style={{ height: '210px'}}/>
        <div className="card-body">
          <h5 className="card-title">STRAWBERRY <span style={{color:'red'}}>$50</span></h5>
          <p className="card-text">Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD8} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">BLUEBERRY <span style={{color:'red'}}>$52</span></h5>
          <p className="card-text">Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
  </div>
</div>

 <div className="container mt-4">
  <div className="row justify-content-space-evenly">
    <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD4} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">DRAGON FRUIT <span style={{color:'red'}}>$30</span></h5>
          <p className="card-text"> Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD3} className="card-img-top" alt="Mango"  style={{ height: '175px'}}/>
        <div className="card-body">
          <h5 className="card-title">KIWI <span style={{color:'red'}}>$55</span></h5>
          <p className="card-text"> Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD2} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">ORANGE  <span style={{color:'red'}}>$32</span></h5>
          <p className="card-text"> Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms. </p>
          <a href="aa" className="btn btn-success">Buy now</a> 
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={CD1} className="card-img-top" alt="Mango"  style={{ height: '175px'}}/>
        <div className="card-body">
          <h5 className="card-title">APPLE <span style={{color:'red'}}>$33</span></h5>
          <p className="card-text"> Fresh Fruits Store offers the highest quality hand-picked fruits directly from farms.</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
    </div>
    </div>
    
    </div>  

    <center style={{ fontSize: '30px', marginTop: '20px', textAlign: 'center'}}>FRESH JUICES</center>    
    <div className="mt-5 ms-5">
      <div className="container mt-4">
  <div className="row justify-content-space-evenly">
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice1} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">WATERMELON <span style={{color:'red'}}>$10</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={card1} className="card-img-top" alt="Mango" />
        <div className="card-body">
          <h5 className="card-title">MANGO <span style={{color:'red'}}>$15</span></h5>
          <p className="card-text">"Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice3} className="card-img-top" alt="Mango"  style={{ height: '200px'}}/>
        <div className="card-body">
          <h5 className="card-title">POMEGRANATE  <span style={{color:'red'}}>$20</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice4} className="card-img-top" alt="Mango"  style={{ height: '200px'}}/>
        <div className="card-body">
          <h5 className="card-title">APPLE <span style={{color:'red'}}>$30</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
    </div>
    </div>
    </div>

 <div className="mt-5 ms-5">
      <div className="container mt-4">
  <div className="row justify-content-space-evenly">
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice5} className="card-img-top" alt="Mango"  style={{ height: '230px'}}/>
        <div className="card-body">
          <h5 className="card-title">ORANGE <span style={{color:'red'}}>$27</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice6} className="card-img-top" alt="Mango"  style={{ height: '230px'}}/>
        <div className="card-body">
          <h5 className="card-title">BLUEBERRY <span style={{color:'red'}}>$46</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice7} className="card-img-top" alt="Mango"  style={{ height: '210px'}}/>
        <div className="card-body">
          <h5 className="card-title">STRAWBERRY <span style={{color:'red'}}>$45</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!".</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
     <div className="col-md-3 mb-4">
      <div className="card" style={{ width: '100%' }}>
        <img src={juice8} className="card-img-top" alt="Mango"  style={{ height: '230px'}}/>
        <div className="card-body">
          <h5 className="card-title">AVACADO <span style={{color:'red'}}>$50</span></h5>
          <p className="card-text"> "Enjoy the natural goodness of fresh juices made from hand-picked fruits.!"</p>
          <a href="aa" className="btn btn-success">Buy now</a>
        </div>
      </div>
    </div>
    </div>
    </div>
    </div>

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
        <a href="aa" className="footer-link text-light d-block mb-1">
          <i className="bi bi-facebook me-2"></i>Facebook
        </a>
        <a href="aa" className="footer-link text-light d-block mb-1">
          <i className="bi bi-instagram me-2"></i>Instagram
        </a>
        <a href="aa" className="footer-link text-light d-block">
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
      color: #ffc107 !important; /* gold hover color */
      text-decoration: none !important;
    }
  `}</style>
</footer>

     </div>
    )
}

export default Product;