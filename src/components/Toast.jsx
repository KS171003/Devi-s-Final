import { useCart } from '../context/CartContext';
import { CheckCircle, Info } from 'lucide-react';
import './Toast.css';

export default function Toast() {
  const { toasts } = useCart();

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <div className="toast-icon">
            {toast.type === 'success' ? <CheckCircle size={18} /> : <Info size={18} />}
          </div>
          <span className="toast-message">{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
