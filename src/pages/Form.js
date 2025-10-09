import React from "react";
import formBg from './images/form.jpg'; 

const Form = () => {
  const pageStyle = {
    backgroundImage: `url(${formBg})`,
    backgroundSize: 'cover',         
    backgroundPosition: 'center',    
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',              
    display: 'flex',                 
    justifyContent: 'center',        
    alignItems: 'center',            
    padding: '20px',
    flexDirection: 'column'          
  };

  return (
    <div style={pageStyle}>
      <div className="card shadow p-5 mb-5" style={{ 
        backgroundColor: 'rgba(255, 255, 255, 0.9)', 
        width: '100%', 
        maxWidth: '500px',
        borderRadius: '10px'
      }}>
        <h3 className="mb-4 text-center">Add Product</h3>
        <form>
          <div className="mb-3">
            <label className="form-label">Product Name</label>
            <input type="text" name="name" className="form-control" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Price</label>
            <input type="number" name="price" className="form-control" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea name="description" className="form-control" rows="3"></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100">
            <i className="bi bi-plus-circle me-2"></i>Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
