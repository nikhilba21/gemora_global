import { useState } from 'react';
import api from '../lib/api';

export default function InquiryForm({ product }) {
  const [quantity, setQuantity] = useState(product.moq || 1);
  const [message, setMessage] = useState('Please share wholesale quote, lead time and shipping options.');
  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inquiries', {
        message,
        currency: 'USD',
        country: 'US',
        items: [{ productId: product.id, quantity }]
      });
      setStatus('Inquiry sent successfully.');
    } catch (error) {
      setStatus(error?.response?.data?.message || 'Please login to submit inquiry.');
    }
  };

  return (
    <form onSubmit={submit} className="bg-white border rounded-lg p-4 space-y-3">
      <h3 className="font-semibold">Request Bulk Quote (RFQ)</h3>
      <div>
        <label className="text-sm block mb-1">Quantity</label>
        <input type="number" min={1} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className="w-full border rounded px-3 py-2" />
      </div>
      <div>
        <label className="text-sm block mb-1">Message</label>
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border rounded px-3 py-2 h-28" />
      </div>
      <button type="submit" className="bg-brand text-white px-4 py-2 rounded">Submit Inquiry</button>
      {status ? <p className="text-sm text-stone-600">{status}</p> : null}
    </form>
  );
}
