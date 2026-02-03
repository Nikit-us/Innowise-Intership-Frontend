import React, { useEffect, useState } from 'react';
import { SHOP_ITEMS } from '../constants';
import { getAccessToken } from '../utils/auth';
import { Order, OrderStatus } from '../types';
import { ordersApi } from '../api/orders';
import { usersApi } from '../api/users';
import { paymentsApi } from '../api/payments';

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isCreating, setIsCreating] = useState(false);
  const [selectedItem, setSelectedItem] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [userEmail, setUserEmail] = useState('');

  const fetchOrders = async () => {
    const token = getAccessToken();
    if (!token) return;

    try {
      const statuses = Object.values(OrderStatus).join(',');
      const data = await ordersApi.search(statuses);
      
      setOrders(data);
      
      if (data.length > 0 && !userEmail) {
         const foundEmail = data[0].userInfo.email;
         setUserEmail(foundEmail);
         localStorage.setItem('userId', data[0].userId.toString());
         localStorage.setItem('userEmail', foundEmail);
      }
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const cachedEmail = localStorage.getItem('userEmail');
    if (cachedEmail) setUserEmail(cachedEmail);
    fetchOrders();
  }, []);

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!userEmail) {
      alert("Please enter your email to identify yourself.");
      return;
    }

    try {
      const userData = await usersApi.searchByEmail(userEmail);
      if(userData) {
        localStorage.setItem('userId', userData.id.toString());
        localStorage.setItem('userEmail', userData.email);
      } else {
        alert("User not found with this email.");
        return;
      }

      await ordersApi.create({
        email: userEmail,
        orderItems: [{ itemId: selectedItem, quantity: quantity }]
      });

      alert("Order created!");
      setIsCreating(false);
      fetchOrders();
    } catch (e) {
      console.error(e);
      alert("Error creating order");
    }
  };

  const handlePay = async (orderId: number) => {
    const userIdStr = localStorage.getItem('userId');
    
    if (!userIdStr) {
      alert("Cannot verify user ID. Please ensure your email is correct in the create form.");
      return;
    }

    const amount = (Math.random() * 100).toFixed(2);

    try {
      const data = await paymentsApi.create({
        orderId: orderId,
        userId: parseInt(userIdStr),
        paymentAmount: parseFloat(amount)
      });

      alert(`Payment processed: ${data.status}`);
      fetchOrders(); 
    } catch (e) {
      alert("Payment error");
    }
  };

  const handleDelete = async (id: number) => {
    if(!window.confirm("Are you sure you want to delete this order?")) return;
    
    try {
      await ordersApi.delete(id);
      setOrders(orders.filter(o => o.id !== id));
    } catch (e) {
      alert("Error deleting. You might not be the owner.");
    }
  };

  const handleCancel = async (id: number) => {
      try {
          await ordersApi.cancel(id);
          fetchOrders();
      } catch (e) {
          alert("Error cancelling order");
      }
  }

  return (
    <div className="container mx-auto px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
        <button 
          onClick={() => setIsCreating(!isCreating)} 
          className="bg-primary text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          {isCreating ? 'Close Form' : 'New Order'}
        </button>
      </div>

      {isCreating && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border-t-4 border-primary">
          <h3 className="text-xl font-bold mb-4">Create New Order</h3>
          <form onSubmit={handleCreateOrder} className="grid gap-4 md:grid-cols-2">
            <div>
               <label className="block text-sm font-bold text-gray-700">Your Email (Confirmation)</label>
               <input 
                 type="email" 
                 value={userEmail} 
                 onChange={e => setUserEmail(e.target.value)}
                 className="w-full border p-2 rounded"
                 required
               />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700">Product</label>
              <select 
                value={selectedItem} 
                onChange={e => setSelectedItem(parseInt(e.target.value))}
                className="w-full border p-2 rounded"
              >
                {SHOP_ITEMS.map(item => (
                  <option key={item.id} value={item.id}>{item.name} - ${item.price}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700">Quantity</label>
              <input 
                type="number" 
                min="1" 
                value={quantity} 
                onChange={e => setQuantity(parseInt(e.target.value))}
                className="w-full border p-2 rounded"
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 w-full">
                Place Order
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center text-gray-500">Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="text-center bg-white p-8 rounded shadow">No orders found.</div>
      ) : (
        <div className="grid gap-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="flex justify-between items-start border-b pb-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold">Order #{order.id}</h3>
                  <p className="text-sm text-gray-500">{new Date(order.creationDate).toLocaleString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-bold 
                  ${order.orderStatus === OrderStatus.PAID ? 'bg-green-100 text-green-800' : 
                    order.orderStatus === OrderStatus.FAILED ? 'bg-red-100 text-red-800' : 
                    'bg-yellow-100 text-yellow-800'}`}>
                  {order.orderStatus}
                </span>
              </div>
              
              <div className="mb-4">
                <p className="text-gray-700"><strong>Items:</strong></p>
                <ul className="list-disc list-inside ml-2">
                  {order.orderItems.map(item => {
                    const product = SHOP_ITEMS.find(p => p.id === item.itemId);
                    return (
                      <li key={item.id} className="text-gray-600">
                         {item.quantity}x {product ? product.name : `Item ${item.itemId}`}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="flex gap-2 mt-4">
                {order.orderStatus === OrderStatus.PENDING && (
                  <button 
                    onClick={() => handlePay(order.id)}
                    className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 text-sm"
                  >
                    Pay Now
                  </button>
                )}
                
                {order.orderStatus !== OrderStatus.CANCELLED && order.orderStatus !== OrderStatus.PAID && (
                    <button 
                        onClick={() => handleCancel(order.id)}
                        className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 text-sm"
                    >
                        Cancel Order
                    </button>
                )}

                <button 
                  onClick={() => handleDelete(order.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
