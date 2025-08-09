import "./Order.css";

function Order({ startTime, endTime }) {
  return (
    <div className="order">
      <p>
        We're open from {startTime}:00 to {endTime}:00. Come visit us or order
        online.
      </p>
      <button className="btn">Order</button>
    </div>
  );
}

export default Order;
