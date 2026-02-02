<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Darryldecode\Cart\Facades\CartFacade as Cart;

class CheckoutController extends Controller
{
    public function store(Request $request)
    {
        $user = Auth::user();
        $cartItems = Cart::getContent();

        // Create a new order
        $order = Order::create([
            'user_id' => $user->id,
            'total' => Cart::getTotal(),
            'status' => 'pending',
            'payment_method' => $request->payment_method, // This will be handled later
            'payment_status' => 'unpaid',
            'shipping_address' => $request->shipping_address, // This will be handled later
        ]);

        // Create order items
        foreach ($cartItems as $item) {
            OrderItem::create([
                'order_id' => $order->id,
                'product_id' => $item->id,
                'quantity' => $item->quantity,
                'price' => $item->price,
            ]);
        }

        // Clear the cart
        Cart::clear();

        return redirect()->route('orders.index')->with('success', 'Order placed successfully!');
    }
}
