
import React from 'react';
import { useForm, Head } from '@inertiajs/react';

export default function Create({ cartItems, cartTotal }) {
    const { data, setData, post, processing, errors } = useForm({
        first_name: '',
        last_name: '',
        address: '',
        city: '',
        country: '',
        postal_code: '',
    });

    function submit(e) {
        e.preventDefault();
        post('/orders');
    }

    return (
        <>
            <Head title="Checkout" />
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Shipping Information</h2>
                        <form onSubmit={submit}>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">First Name</label>
                                    <input
                                        type="text"
                                        id="first_name"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.first_name}
                                        onChange={(e) => setData('first_name', e.target.value)}
                                        required
                                    />
                                    {errors.first_name && <div className="text-red-500 text-sm mt-1">{errors.first_name}</div>}
                                </div>
                                <div>
                                    <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">Last Name</label>
                                    <input
                                        type="text"
                                        id="last_name"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.last_name}
                                        onChange={(e) => setData('last_name', e.target.value)}
                                        required
                                    />
                                    {errors.last_name && <div className="text-red-500 text-sm mt-1">{errors.last_name}</div>}
                                </div>
                            </div>

                            <div className="mt-4">
                                <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
                                <input
                                    type="text"
                                    id="address"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                    value={data.address}
                                    onChange={(e) => setData('address', e.target.value)}
                                    required
                                />
                                {errors.address && <div className="text-red-500 text-sm mt-1">{errors.address}</div>}
                            </div>

                            <div className="mt-4 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-4">
                                <div>
                                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                                    <input
                                        type="text"
                                        id="city"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.city}
                                        onChange={(e) => setData('city', e.target.value)}
                                        required
                                    />
                                    {errors.city && <div className="text-red-500 text-sm mt-1">{errors.city}</div>}
                                </div>

                                <div>
                                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
                                    <input
                                        type="text"
                                        id="country"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                        value={data.country}
                                        onChange={(e) => setData('country', e.target.value)}
                                        required
                                    />
                                    {errors.country && <div className="text-red-500 text-sm mt-1">{errors.country}</div>}
                                </div>
                            </div>

                            <div className="mt-4">
                                <label htmlFor="postal_code" className="block text-sm font-medium text-gray-700">Postal Code</label>
                                <input
                                    type="text"
                                    id="postal_code"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                                    value={data.postal_code}
                                    onChange={(e) => setData('postal_code', e.target.value)}
                                    required
                                />
                                {errors.postal_code && <div className="text-red-500 text-sm mt-1">{errors.postal_code}</div>}
                            </div>

                            <div className="mt-8">
                                <button
                                    type="submit"
                                    className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    disabled={processing}
                                >
                                    {processing ? 'Processing...' : 'Place Order'}
                                </button>
                            </div>
                        </form>
                    </div>

                    <div>
                        <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
                        <div className="bg-white shadow-md rounded-lg p-6">
                            {Object.values(cartItems).map((item) => (
                                <div key={item.id} className="flex justify-between items-center mb-4">
                                    <div>
                                        <h3 className="text-lg font-medium">{item.name}</h3>
                                        <p className="text-gray-600">Quantity: {item.quantity}</p>
                                    </div>
                                    <p className="text-lg font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                            <hr className="my-4" />
                            <div className="flex justify-between items-center font-bold text-xl">
                                <h3>Total</h3>
                                <p>${parseFloat(cartTotal).toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
