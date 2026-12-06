import "./Cart.css";

export default function Cart(props) {
  return (
    <div>
      <div className="main2-box">
        <p className="main2-box-p">{props.Cart_p}</p>
        <h3 className="main2-box-h3">{props.Cart_h3}</h3>
      </div>
    </div>
  );
}
