import React, { useState } from 'react';
import PublicLayout from '../Components/PublicLayout';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

const PaymentPage = () => {
  const userId = localStorage.getItem("userId");
  const [paymentMode, setPaymentMode] = useState("");
  const [address, setAddress] = useState("");
  const [cardDetails, setCardDetails] = useState({ cardNumber: '', expiry: '', cvv: '' });

  const navigate = useNavigate();

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address) {
      toast.error("Please enter your delivery address");
      return;
    }

    if (paymentMode === 'online') {
      const { cardNumber, expiry, cvv } = cardDetails;
      if (!cardNumber || !expiry || !cvv) {
        toast.error('Please fill in all card details');
        return;
      }
    }

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/place_order/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            userId,
            address,
            paymentMode,
            cardNumber: paymentMode === 'online' ? cardDetails.cardNumber : '',
            expiry: paymentMode === 'online' ? cardDetails.expiry : '',
            cvv: paymentMode === 'online' ? cardDetails.cvv : ''
          })
        }
      );

      const data = await response.json();
      if (response.status === 201) {
        toast.success(data.message);
        setTimeout(() => navigate('/my-orders'), 2000);
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error connecting to server");
    }
  };

  return (
    <PublicLayout>
      <ToastContainer position="top-center" autoClose={2000} toastStyle={{ fontSize: '14px', width: '320px', minHeight: '50px' }} />
      <div className="container py-5">
        <div className="text-center mb-4">
          <h3 className="text-primary">
            <i className="fas fa-credit-card me-2"></i>Checkout & Payment
          </h3>
        </div>

        <form className="card p-4 shadow-sm" onSubmit={handlePlaceOrder}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Delivery Address</label>
            <textarea
              className="form-control border-primary-subtle"
              rows="3"
              placeholder="Enter your full delivery address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Payment Method</label>
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="paymentMode"
                value="cod"
                checked={paymentMode === 'cod'}
                onChange={() => setPaymentMode('cod')}
              />
              <label className="form-check-label">Cash On Delivery</label>
            </div>

            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name="paymentMode"
                value="online"
                checked={paymentMode === 'online'}
                onChange={() => setPaymentMode('online')}
              />
              <label className="form-check-label">Online Payment</label>
            </div>
          </div>

          {paymentMode === 'online' && (
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Card Number</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="1234 **** **** ****"
                  value={cardDetails.cardNumber}
                  onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Expiry</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">CVV</label>
                <input
                  className="form-control"
                  type="password"
                  placeholder="***"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-success mt-4 w-100" >
            <i className="fas fa-check-circle me-2"></i>Confirm and Place Order
          </button>
        </form>
      </div>
    </PublicLayout>
  );
};

export default PaymentPage;