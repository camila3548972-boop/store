<x-app-layout>
    <x-slot name="header">
        <h2 class="font-semibold text-xl text-gray-800 dark:text-gray-200 leading-tight">
            {{ __('My Orders') }}
        </h2>
    </x-slot>

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900 dark:text-gray-100">
                    @if (session('success'))
                        <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                            <span class="block sm:inline">{{ session('success') }}</span>
                        </div>
                    @endif

                    <h3 class="text-2xl font-semibold mb-4">Your Orders</h3>

                    @forelse ($orders as $order)
                        <div class="border-b border-gray-200 dark:border-gray-700 py-4">
                            <div class="flex justify-between items-center">
                                <div>
                                    <p class="text-lg font-semibold">Order #{{ $order->id }}</p>
                                    <p class="text-sm text-gray-500 dark:text-gray-400">Placed on {{ $order->created_at->format('F j, Y') }}</p>
                                </div>
                                <div>
                                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                        {{ $order->status }}
                                    </span>
                                </div>
                                <div>
                                    <p class="text-lg font-semibold">${{ $order->total }}</p>
                                </div>
                                <div>
                                    <a href="{{ route('orders.show', $order) }}" class="text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-600">View Details</a>
                                </div>
                            </div>
                        </div>
                    @empty
                        <p>You have no orders.</p>
                    @endforelse
                </div>
            </div>
        </div>
    </div>
</x-app-layout>
