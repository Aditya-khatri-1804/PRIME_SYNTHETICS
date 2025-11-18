import { useSelector, useDispatch } from "react-redux";
import { addToCart, decreaseQuantity } from "../redux/cartSlice";
import { useState, useEffect } from "react";

const upiId = "adikhatri1804-1@oksbi"; // <-- Apna UPI ID yaha daalein
const payeeName = "Prime Synthetics";    // <-- Apna naam ya business name yaha daalein

export default function ProductCart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const [showQR, setShowQR] = useState(false);
  const [qrData, setQrData] = useState("");
  const [loading, setLoading] = useState(false);

  const generateUpiUrl = (amount) => {
    return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${amount.toFixed(2)}&cu=INR`;
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty! Add products first.");
      return;
    }

    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const upiUrl = generateUpiUrl(total);
    setQrData(upiUrl);
    setShowQR(true);
  };

  return (
    <div
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "auto",
        backgroundColor: "#fafafa",
        borderRadius: "12px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#c81b14",
          fontWeight: "700",
          fontSize: "28px",
          letterSpacing: "1px",
        }}
      >
        🛒 Your Shopping Cart
      </h2>

      {cartItems.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            fontSize: "20px",
            color: "#777",
            fontStyle: "italic",
          }}
        >
          Your cart is empty. Start adding some products!
        </p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#fff",
                borderRadius: "10px",
                padding: "20px 25px",
                marginBottom: "20px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                transition: "transform 0.3s ease",
              }}
            >
              <div style={{ flex: 1 }}>
                <h3
                  style={{
                    margin: "0 0 8px",
                    color: "#222",
                    fontSize: "22px",
                    fontWeight: "600",
                  }}
                >
                  {item.product_name}
                </h3>
                <p style={{ margin: "0 0 10px", color: "#555", fontSize: "15px" }}>
                  {item.description}
                </p>
                <p
                  style={{
                    margin: "0",
                    fontWeight: "700",
                    color: "#c81b14",
                    fontSize: "18px",
                  }}
                >
                  ₹{(item.price * item.quantity).toFixed(2)}
                  <span
                    style={{
                      fontWeight: "400",
                      fontSize: "14px",
                      color: "#999",
                      marginLeft: "8px",
                    }}
                  >
                    ({item.quantity} × ₹{item.price})
                  </span>
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  aria-label={`Decrease quantity of ${item.product_name}`}
                  style={{
                    width: "38px",
                    height: "38px",
                    fontSize: "22px",
                    fontWeight: "bold",
                    borderRadius: "50%",
                    border: "none",
                    backgroundColor: "#ffcccc",
                    color: "#c81b14",
                    cursor: "pointer",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                  }}
                >
                  −
                </button>

                <span
                  aria-live="polite"
                  style={{
                    minWidth: "24px",
                    textAlign: "center",
                    fontSize: "18px",
                    fontWeight: "600",
                    userSelect: "none",
                  }}
                >
                  {item.quantity}
                </span>

                <button
                  onClick={() => dispatch(addToCart(item))}
                  aria-label={`Increase quantity of ${item.product_name}`}
                  style={{
                    width: "38px",
                    height: "38px",
                    fontSize: "22px",
                    fontWeight: "bold",
                    borderRadius: "50%",
                    border: "none",
                    backgroundColor: "#c81b14",
                    color: "#fff",
                    cursor: "pointer",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                  }}
                >
                  +
                </button>
              </div>
            </div>
          ))}

          {/* Place Order Button */}
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              style={{
                backgroundColor: loading ? "#999" : "#c81b14",
                color: "#fff",
                padding: "15px 40px",
                fontSize: "18px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 10px rgba(200, 27, 20, 0.7)",
              }}
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </div>
        </>
      )}

      {/* QR Modal */}
      {showQR && (
        <div
          onClick={() => setShowQR(false)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            cursor: "pointer",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#fff",
              padding: "30px",
              borderRadius: "15px",
              boxShadow: "0 0 20px rgba(0,0,0,0.3)",
              textAlign: "center",
              maxWidth: "400px",
            }}
          >
            <h3 style={{ marginBottom: "20px", color: "#c81b14" }}>
              Scan to Pay
            </h3>

            {qrData ? (
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
                  qrData
                )}&size=300x300`}
                alt="QR Code for Payment"
                style={{ width: "100%", height: "300px" }}
              />
            ) : (
              <p>Generating QR...</p>
            )}

            <p style={{ marginTop: "20px", color: "#555" }}>
              Scan this QR using any UPI app to complete your payment.
            </p>

            <button
              onClick={() => setShowQR(false)}
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#c81b14",
                color: "#fff",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// payment add here(ek var ctrl+z karvanu payment mate ek var code add karyo che)

// import React, { useState, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { addToCart, decreaseQuantity } from "../redux/cartSlice";

// export default function ProductCart() {
//   const cartItems = useSelector((state) => state.cart.items);
//   const dispatch = useDispatch();

//   // Step 1: Show QR popup
//   const [showQRPopup, setShowQRPopup] = useState(false);

//   // Step 2: Show payment confirmation message popup
//   const [paymentDonePopup, setPaymentDonePopup] = useState(false);

//   // Place order handler shows QR popup
//   const handlePlaceOrder = () => {
//     if (cartItems.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }
//     setShowQRPopup(true);
//   };

//   // When user clicks confirm payment inside popup
//   const handleConfirmPayment = () => {
//     setShowQRPopup(false);
//     setPaymentDonePopup(true);
//   };

//   // Auto hide payment confirmation popup after 3 seconds
//   useEffect(() => {
//     if (paymentDonePopup) {
//       const timer = setTimeout(() => {
//         setPaymentDonePopup(false);
//         // stays on same page, no redirect
//       }, 3000);

//       return () => clearTimeout(timer);
//     }
//   }, [paymentDonePopup]);

//   return (
//     <div style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
//       <h2 style={{ textAlign: "center", marginBottom: "30px" }}>🛒 Your Shopping Cart</h2>

//       {cartItems.length === 0 ? (
//         <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>
//           Your cart is empty. Start adding some products!
//         </p>
//       ) : (
//         cartItems.map((item) => (
//           <div
//             key={item.id}
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               backgroundColor: "#fff",
//               borderRadius: "10px",
//               padding: "20px",
//               marginBottom: "20px",
//               boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
//             }}
//           >
//             <div style={{ flex: 1 }}>
//               <h3 style={{ margin: "0 0 10px", color: "#333" }}>{item.product_name}</h3>
//               <p style={{ margin: "0 0 5px", color: "#666" }}>{item.description}</p>
//               <p style={{ margin: "0", fontWeight: "bold", color: "#c81b14" }}>
//                 ₹{item.price}
//               </p>
//             </div>

//             <div style={{ display: "flex", alignItems: "center" }}>
//               <button
//                 onClick={() => dispatch(decreaseQuantity(item.id))}
//                 style={{
//                   width: "35px",
//                   height: "35px",
//                   fontSize: "20px",
//                   fontWeight: "bold",
//                   borderRadius: "50%",
//                   border: "none",
//                   backgroundColor: "#ffebeb",
//                   color: "#c81b14",
//                   cursor: "pointer",
//                 }}
//               >
//                 −
//               </button>

//               <span
//                 style={{
//                   margin: "0 15px",
//                   fontSize: "18px",
//                   fontWeight: "bold",
//                   minWidth: "20px",
//                   textAlign: "center",
//                 }}
//               >
//                 {item.quantity}
//               </span>

//               <button
//                 onClick={() => dispatch(addToCart(item))}
//                 style={{
//                   width: "35px",
//                   height: "35px",
//                   fontSize: "20px",
//                   fontWeight: "bold",
//                   borderRadius: "50%",
//                   border: "none",
//                   backgroundColor: "#c81b14",
//                   color: "#fff",
//                   cursor: "pointer",
//                 }}
//               >
//                 +
//               </button>
//             </div>
//           </div>
//         ))
//       )}

//       <div style={{ textAlign: "center", marginTop: "40px" }}>
//         <button
//           onClick={handlePlaceOrder}
//           style={{
//             padding: "15px 40px",
//             backgroundColor: "#c81b14",
//             color: "#fff",
//             fontSize: "18px",
//             border: "none",
//             borderRadius: "8px",
//             cursor: "pointer",
//           }}
//         >
//           Place Order
//         </button>
//       </div>

//       {/* QR Code Popup */}
//       {showQRPopup && (
//         <div
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.6)",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             zIndex: 1000,
//           }}
//         >
//           <div
//             style={{
//               backgroundColor: "#fff",
//               padding: "30px",
//               borderRadius: "15px",
//               boxShadow: "0 0 20px rgba(0,0,0,0.3)",
//               textAlign: "center",
//               maxWidth: "400px",
//             }}
//           >
//             <h3 style={{ marginBottom: "20px", color: "#c81b14" }}>Scan to Pay</h3>
//             <img
//               src="/src/assets/gpay.jpg" // Change path if needed
//               alt="QR Code for Payment"
//               style={{ width: "300px", height: "300px" }}
//             />
//             <p style={{ marginTop: "20px", color: "#555" }}>
//               Scan this QR code using your preferred payment app to complete the order.
//             </p>

//             <button
//               onClick={handleConfirmPayment}
//               style={{
//                 marginTop: "20px",
//                 padding: "10px 20px",
//                 backgroundColor: "#c81b14",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//               }}
//             >
//               I have completed payment
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Payment Done Popup */}
//       {paymentDonePopup && (
//         <div
//           style={{
//             position: "fixed",
//             top: "20%",
//             left: "50%",
//             transform: "translateX(-50%)",
//             backgroundColor: "#d4edda",
//             border: "1px solid #c3e6cb",
//             color: "#155724",
//             padding: "20px 40px",
//             borderRadius: "8px",
//             zIndex: 1100,
//             boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//           }}
//         >
//           <strong>Payment received in Google Pay!</strong>
//         </div>
//       )}
//     </div>
//   );
// }
