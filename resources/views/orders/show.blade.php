<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {{ __('Order Details') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900 dark:text-gray-100">
                    <h3 class="text-2xl font-semibold mb-4">Order #{{ $order->id }}</h3>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                            <p class="font-semibold">Order Date:</p>
                            <p>{{ $order->created_at->format('F j, Y') }}</p>
                        </div>
                        <div>
                            <p class="font-semibold">Total Amount:</p>
                            <p>${{ $order->total }}</p>
                        </div>
                        <div>
                            <p class="font-semibold">Status:</p>
                            <p>
                                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                    {{ $order->status }}
                                </span>
                            </p>
                        </div>
                        <div>
                            <p class="font-semibold">Shipping Address:</p>
                            <p>{{ $order->shipping_address }}</p>
                        </div>
                    </div>

                    <h4 class="text-xl font-semibold mb-4">Items in this Order</h4>

                    <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" class="px-6 py-3">Product</th>
                                <th scope="col" class="px-6 py-3">Quantity</th>
                                <th scope="col" class="px-6 py-3">Price</th>
                                <th scope="col" class="px-6 py-3">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($order->items as $item)
                                <tr class="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                    <td class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {{ $item->product->name }}
                                    </td>
                                    <td class="px-6 py-4">
                                        {{ $item->quantity }}
                                    </td>
                                    <td class="px-6 py-4">
                                        ${{ $item->price }}
                                    </td>
                                    <td class="px-6 py-4">
                                        ${{ $item->price * $item->quantity }}
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>

                    <div class="mt-6">
                        <a href="{{ route('orders.index') }}" class="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-600"> Back to My Orders</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</x-app-layout>
