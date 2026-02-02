
import React from 'react';
import { Head } from '@inertiajs/react';

export default function Show({ order }) {
    const shippingAddress = JSON.parse(order.shipping_address);

    return (
        <>
            <Head title={`Order #${order.id}`} />
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">Order Details</h1>

                <div className="bg-white shadow-md rounded-lg p-6 mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                            <h2 className="text-xl font-semibold mb-2">Order Information</h2>
                            <p><span className="font-medium">Order ID:</span> #{order.id}</p>
                            <p><span className="font-medium">Date:</span> {new Date(order.created_at).toLocaleDateString()}</p>
                            <p><span className="font-medium">Status:</span> <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>{order.status}</span></p>
                            <p className="font-bold text-2xl mt-4">Total: ${parseFloat(order.total_price).toFixed(2)}</p>
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold mb-2">Shipping Address</h2>
                            <p>{shippingAddress.first_name} {shippingAddress.last_name}</p>
                            <p>{shippingAddress.address}</p>
                            <p>{shippingAddress.city}, {shippingAddress.postal_code}</p>
                            <p>{shippingAddress.country}</p>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-2xl font-semibold mb-4">Order Items</h2>
                    <div className="space-y-4">
                        {order.items.map((item) => (
                            <div key={item.id} className="bg-white shadow-md rounded-lg p-4 flex items-center space-x-4">
                                <img src={item.product.image_url || `https://via.placeholder.com/150/` } alt={item.product.name} className="w-24 h-24 object-cover rounded-md" />
                                <div className="flex-1">
                                    <h3 className="text-lg font-medium">{item.product.name}</h3>
                                    <p className="text-gray-600">Quantity: {item.quantity}</p>
                                    <p className="text-gray-600">Price: ${parseFloat(item.price).toFixed(2)}</p>
                                </div>
                                <p className="text-lg font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
