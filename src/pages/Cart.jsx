import CartItem from "../components/CartItem";
import { useGetProducts } from "../context/ProductsContext";

const Cart = () => {

    const {isCart, setIsCart} = useGetProducts()

    const renderCartItems = isCart.map((item) => {
        return <CartItem key={item.id} product={item} setIsCart={setIsCart}/>
    })

    const subTotal = isCart.reduce((acc, val)=>{
        return acc + (val.quantity * val.price)
    }, 0)

    return (
        <main className="mx-auto max-w-7xl px-6 py-12">

            {/* Header */}
            <div className="mb-10">
                <p className="mb-2 text-sm font-medium uppercase tracking-widest text-gray-500">
                    Your Shopping Bag
                </p>

                <h1 className="text-4xl font-bold text-gray-900">
                    Shopping Cart
                </h1>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

                {/* Cart Items */}
                <section className="rounded-2xl border border-gray-200 bg-white px-6 lg:col-span-2">
                    {isCart.length !=0 ? renderCartItems : <h1 className="text-md my-8 mx-5 font-semibold">Items Not Found</h1>}
                </section>

                {/* Summary */}
                <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">

                    <h2 className="mb-6 text-xl font-bold text-gray-900">
                        Order Summary
                    </h2>

                    <div className="space-y-4 border-b border-gray-200 pb-6">

                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">
                                Subtotal
                            </span>

                            <span className="font-medium text-gray-900">
                                ${subTotal}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">
                                Shipping
                            </span>

                            <span className="font-medium text-gray-900">
                                ${Math.floor((subTotal * 6.7)/ 100)}
                            </span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">
                                Tax
                            </span>

                            <span className="font-medium text-gray-900">
                                ${Math.floor((subTotal * (18 / 100)))}
                            </span>
                        </div>

                    </div>

                    <div className="flex justify-between py-6">
                        <span className="text-lg font-semibold">
                            Total
                        </span>

                        <span className="text-xl font-bold">
                            ${Math.floor(subTotal + ((subTotal * 6.7)/ 100) + (subTotal * (18 / 100)))}
                        </span>
                    </div>

                    <button className="w-full rounded-xl bg-black px-5 py-3 font-medium text-white transition hover:bg-gray-800">
                        Checkout
                    </button>

                </aside>

            </div>
        </main>
    );
};

export default Cart;