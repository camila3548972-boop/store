<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Darryldecode\Cart\Facades\CartFacade as Cart;

class CartController extends Controller
{
    /**
     * Display the user's shopping cart.
     */
    public function index()
    {
        $cartItems = Cart::session(auth()->id())->getContent()->sortBy('name');
        $cartTotal = Cart::session(auth()->id())->getTotal();
        $cartCount = Cart::session(auth()->id())->getContent()->count();

        return Inertia::render('Cart/Index', [
            'cartItems' => $cartItems,
            'cartTotal' => $cartTotal,
            'cartCount' => $cartCount,
        ]);
    }

    /**
     * Add a product to the cart.
     */
    public function store(Request $request)
    {
        $product = Product::findOrFail($request->input('product_id'));

        Cart::session(auth()->id())->add([
            'id' => $product->id,
            'name' => $product->name,
            'price' => $product->price,
            'quantity' => $request->input('quantity', 1),
            'attributes' => [
                'image_url' => $product->image_url
            ],
            'associatedModel' => $product
        ]);

        return redirect()->back()->with('success', 'Product added to cart!');
    }

    /**
     * Update the specified item in the cart.
     */
    public function update(Request $request, $itemId)
    {
        Cart::session(auth()->id())->update($itemId, [
            'quantity' => [
                'relative' => false,
                'value' => $request->quantity
            ],
        ]);

        return redirect()->route('cart.index')->with('success', 'Cart updated successfully!');
    }

    /**
     * Remove the specified item from the cart.
     */
    public function destroy($itemId)
    {
        Cart::session(auth()->id())->remove($itemId);

        return redirect()->route('cart.index')->with('success', 'Item removed from cart!');
    }
}
