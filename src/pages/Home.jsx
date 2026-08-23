import ProductCard from "../components/ProductCard";
import { useGetProducts } from "../context/ProductsContext";

const Home = () => {

    const {products, setProducts} = useGetProducts()

    const renderCards = products.map((product)=>{
        return <ProductCard key={product.id} product={product}/>
    })
    return (

        <main className="mx-auto max-w-7xl px-6 py-12">

            {/* Hero */}
            <section className="mb-12">
                <p className="mb-3 text-sm font-medium uppercase tracking-widest text-gray-500">
                    New Collection
                </p>

                <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">
                    Find products you'll love.
                </h1>

                <p className="mt-4 max-w-xl text-gray-500">
                    Explore our collection of simple, modern and carefully selected
                    products.
                </p>
            </section>

            {/* Products */}
            <section>
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Products
                    </h2>

                    <span className="text-sm text-gray-500">
                        6 Products
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.length != 0 ? renderCards : <h1 className="text-xl font-semibold">Products Not Found</h1>}
                </div>
            </section>

        </main>

    );
};

export default Home;