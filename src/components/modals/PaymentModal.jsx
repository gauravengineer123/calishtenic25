import React, { useState } from 'react';

export default function PaymentModal({ selectedPlan, onClose, onSuccess }) {
  const [selectedPayment, setSelectedPayment] = useState('');
  const [formData, setFormData] = useState({});

  const handlePaymentSelect = (method) => {
    setSelectedPayment(method);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePayment = () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    onSuccess();
  };

  return (
    <div className="page-modal active flex items-center justify-center p-4">
      <div className="page-content max-w-2xl w-full">
        <span 
          className="close-modal cursor-pointer text-2xl text-gray-600 hover:text-primary absolute top-4 right-4"
          onClick={onClose}
        >
          &times;
        </span>
        
        <h2 className="text-3xl font-bold mb-6 text-primary">Complete Your Subscription</h2>
        
        <div className="mb-6">
          <h3 className="text-xl font-bold mb-4">Selected Plan: <span className="text-primary">{selectedPlan.name}</span></h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-2xl font-bold">₹{selectedPlan.price} <span className="text-lg text-gray-600">/ month</span></p>
          </div>
        </div>
        
        <div className="mb-6">
          <h3 className="text-xl font-bold mb-4">Choose Payment Method</h3>
          
          <div 
            className={`payment-option ${selectedPayment === 'credit-card' ? 'selected' : ''}`}
            onClick={() => handlePaymentSelect('credit-card')}
          >
            <div className="flex items-center">
              <i className="fas fa-credit-card text-2xl mr-4 text-primary"></i>
              <div>
                <h4 className="font-bold">Credit/Debit Card</h4>
                <p className="text-sm text-gray-600">Pay with Visa, Mastercard, Rupay, etc.</p>
              </div>
            </div>
          </div>
          
          <div 
            className={`payment-option ${selectedPayment === 'upi' ? 'selected' : ''}`}
            onClick={() => handlePaymentSelect('upi')}
          >
            <div className="flex items-center">
              <i className="fas fa-mobile-alt text-2xl mr-4 text-primary"></i>
              <div>
                <h4 className="font-bold">UPI</h4>
                <p className="text-sm text-gray-600">Pay with Google Pay, PhonePe, Paytm, etc.</p>
              </div>
            </div>
          </div>
          
          <div 
            className={`payment-option ${selectedPayment === 'net-banking' ? 'selected' : ''}`}
            onClick={() => handlePaymentSelect('net-banking')}
          >
            <div className="flex items-center">
              <i className="fas fa-university text-2xl mr-4 text-primary"></i>
              <div>
                <h4 className="font-bold">Net Banking</h4>
                <p className="text-sm text-gray-600">Pay directly from your bank account</p>
              </div>
            </div>
          </div>
        </div>
        
        {selectedPayment === 'credit-card' && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-4">Card Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Card Number</label>
                <input 
                  type="text" 
                  name="cardNumber"
                  value={formData.cardNumber || ''}
                  onChange={handleInputChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                  placeholder="1234 5678 9012 3456" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Expiry Date</label>
                  <input 
                    type="text" 
                    name="expiry"
                    value={formData.expiry || ''}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    placeholder="MM/YY" 
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">CVV</label>
                  <input 
                    type="text" 
                    name="cvv"
                    value={formData.cvv || ''}
                    onChange={handleInputChange}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                    placeholder="123" 
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        
        {selectedPayment === 'upi' && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-4">UPI Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">UPI ID</label>
                <input 
                  type="text" 
                  name="upiId"
                  value={formData.upiId || ''}
                  onChange={handleInputChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                  placeholder="yourname@upi" 
                />
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">You will receive a payment request on your UPI app. Please approve it to complete the payment.</p>
              </div>
            </div>
          </div>
        )}
        
        {selectedPayment === 'net-banking' && (
          <div className="mb-6">
            <h3 className="text-lg font-bold mb-4">Net Banking Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Select Bank</label>
                <select 
                  name="bank"
                  value={formData.bank || ''}
                  onChange={handleInputChange}
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">-- Select Bank --</option>
                  <option value="sbi">State Bank of India</option>
                  <option value="hdfc">HDFC Bank</option>
                  <option value="icici">ICICI Bank</option>
                  <option value="axis">Axis Bank</option>
                </select>
              </div>
            </div>
          </div>
        )}
        
        <div className="flex space-x-4">
          <button 
            onClick={onClose}
            className="flex-1 bg-gray-300 text-black py-3 rounded-lg font-bold hover:bg-gray-400"
          >
            Cancel
          </button>
          <button 
            onClick={handlePayment}
            className="flex-1 btn-primary py-3 rounded-lg font-bold hover:bg-red-700"
          >
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  );
}
