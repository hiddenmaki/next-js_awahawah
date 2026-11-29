import React from 'react'
import Link from 'next/link';

type Product ={
    id: number;
    name: string;
    price: number;
}

async function getProducts(): Promise<Product[]> {
    return [
        { id : 1, name: "Apple", price: 100},
        { id : 2, name: "Mango", price: 120},
        { id : 3, name: "Kiwi", price: 180},
    ]
    
}

async function ProductsPage() {

    const products = await getProducts();

  return (
    <main className='p-8'>
        <h1 className='text-3xl font-bold'>Products List</h1>

        <div className='mt-6 grid gap-4'>
            {products.map((products) => (
                <div key={products.id} className='rounded-lg border p-4'>
                    <h2 className='text-xl font-semibold'>{products.name}</h2>
                    <p className='mt-2 mb-4'>price {products.price} Baht</p>  

                    <Link 
                        href={'/products/${product.id}'}
                        className='mt-4 inline-black rounded bg-black px-4 py-2 text-white'
                    >Detail
                    </Link>       

                </div>

            ))}
        </div>
    </main>
  )
}

export default ProductsPage