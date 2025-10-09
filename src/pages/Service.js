import img1 from './images/service.jpg'

const ServicePage = () => {
  return (
    <div>
      <div>
        <div className="bg-dark text-white text-center py-5 mt-2">
          <h1>Our Fresh Fruits & Juices</h1>
          <p className="lead">Naturally delicious, delivered with care.</p>
        </div>

        <div className="container my-5">
          <div className="row">
            <div className="col-md-6">
              <h3>Why Choose Us?</h3>
              <p>
                We bring you farm-fresh fruits and freshly squeezed juices made with love.
                Our team ensures hygiene, freshness, and fast delivery to your doorstep.
              </p>
              <ul>
                <li>100% natural and seasonal fruits</li>
                <li>No added sugar or preservatives</li>
                <li>Affordable prices and quick service</li>
                <li>Customized fruit baskets available</li>
              </ul>
            </div>
            <div className="col-md-6">
              <img
                src={img1}
                className="img-fluid rounded"
                alt="Fresh Fruits and Juices"
              />
            </div>
          </div>
        </div>

        <div className="bg-light py-5">
          <div className="container text-center">
            <h2 className="mb-4">Our Services</h2>
            <div className="row">
              <div className="col-md-4 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">Fresh Fruits</h5>
                    <p className="card-text">
                      We offer a wide variety of fresh fruits including apples, bananas,
                      mangoes, papayas, and more. Perfect for a healthy snack.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">Natural Juices</h5>
                    <p className="card-text">
                      Cold-pressed juices made from handpicked fruits. No added sugar or preservatives.
                      Refresh your day with pure goodness.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4 mb-4">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">Custom Fruit Baskets</h5>
                    <p className="card-text">
                      Send a gift of health and love. Choose your own fruits, packaging style, and occasion. 
                      We deliver it fresh and fast.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-dark text-white py-4">
          <h4>Want to place an order or ask something?</h4>
          <p>We are just a message away!</p>
          <a href="https://wa.me/your-number" className="btn btn-light mt-2">
            Contact Us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicePage;
