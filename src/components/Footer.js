import React from "react";

export default function Footer(props) {
  return (
    <div className="row  mt-6">
      <button
        className="btn btn-danger col-2"
        onClick={() => {
          props.resetQuantity();
        }}
      >
        Reset
      </button>
      <div className="col-8 bg-white text-dark text-center">Total Amount: 
        {props.totalAmount}
      </div>
      <button className="btn btn-primary col-2">Pay Now</button>
    </div> 
  );
}