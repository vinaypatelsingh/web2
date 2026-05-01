import { useState } from 'react';
import { FaCreditCard, FaSpinner } from 'react-icons/fa';

interface PaymentButtonProps {
  amount: number; // in rupees
  description: string;
  onSuccess: (transactionId: string) => void;
  onFailure?: () => void;
  label?: string;
  className?: string;
}

const PaymentButton = ({
  amount,
  description,
  onSuccess,
  onFailure,
  label,
  className = '',
}: PaymentButtonProps) => {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    // Razorpay integration stub
    // In production, replace with actual Razorpay SDK call
    try {
      // Simulate API call to create order
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // TODO: Replace with real Razorpay implementation
      // const options = {
      //   key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      //   amount: amount * 100, // in paisa
      //   currency: 'INR',
      //   name: 'All India Labour Welfare Sewa Sangh',
      //   description: description,
      //   order_id: orderData.id,
      //   handler: (response) => {
      //     onSuccess(response.razorpay_payment_id);
      //   },
      //   prefill: { name: '', email: '', contact: '' },
      //   theme: { color: '#FF9933' },
      // };
      // const rzp = new (window as any).Razorpay(options);
      // rzp.open();

      // Demo: simulate success after 1.5s
      await new Promise((resolve) => setTimeout(resolve, 500));
      const mockTxnId = `TXN${Date.now()}`;
      onSuccess(mockTxnId);
    } catch {
      onFailure?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className={`flex items-center justify-center gap-2 btn-patriotic disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      {loading ? (
        <>
          <div className="spinner w-4 h-4" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <FaCreditCard />
          <span>{label || `Pay ₹${amount}`}</span>
        </>
      )}
    </button>
  );
};

export default PaymentButton;
