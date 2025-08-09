import "./Footer.css";
import Order from "./Order.jsx";
function Footer({ startTime, endTime }) {
  const hour = new Date().getHours();
  const isOpen = hour >= startTime && hour <= endTime;
  return (
    <footer className="footer">
      {isOpen ? (
        <Order {...{ startTime, endTime }} />
      ) : (
        <p>
          We're happy to welcome you between {startTime}:00 and {endTime}:00.
        </p>
      )}
    </footer>
  );
}

export default Footer;
