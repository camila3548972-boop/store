<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Darryldecode\Cart\Facades\CartFacade as Cart;

class OrderController extends Controller
{
    /**
     * Show the checkout page.
     */
    public function create()
    {
        $cartItems = Cart::session(auth()->id())->getContent();
        $cartTotal = Cart::session(auth()->id())->getTotal();

        if ($cartItems->isEmpty()) {
            return redirect()->route('products.index')->with('info', 'Your cart is empty. Please add products to proceed to checkout.');
        }

        return Inertia::render('Checkout/Create', [
            'cartItems' => $cartItems,
            'cartTotal' => $cartTotal,
        ]);
    }

    /**
     * Store a newly created order in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:255',
            'country' => 'required|string|max:255',
            'postal_code' => 'required|string|max:20',
        ]);

        $cartItems = Cart::session(auth()->id())->getContent();
        $total = Cart::session(auth()->id())->getTotal();

        if ($cartItems->isEmpty()) {
            return redirect()->route('products.index')->with('error', 'Your cart is empty.');
        }

        // Create the order
        $order = Order::create([
            'user_id' => Auth::id(),
            'total_price' => $total,
            'status' => 'pending', // Default status
            'shipping_address' => $validatedData, // Store validated shipping details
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
        Cart::session(auth()->id())->clear();

        return redirect()->route('orders.show', $order)->with('success', 'Order placed successfully!');
    }

    /**
     * Display a listing of the user's orders.
     */
    public function index()
    {
        $orders = Auth::user()->orders()->with('items.product')->latest()->get();

        return Inertia::render('Orders/Index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Display the specified order.
     */
    public function show(Order $order)
    {
        // Authorize that the user owns the order
        if ($order->user_id !== Auth::id()) {
            abort(403);
        }

        // Load order items with product details
        $order->load('items.product');

        return Inertia::render('Orders/Show', [
            'order' => $order,
        ]);
    }
}
