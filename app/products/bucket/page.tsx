import React from 'react'

type ProductDetailPageProps = {
    params: Promise<{
        id: string;

    }>
}

async function ProductDetailPageProps({ params }: ProductDetailPageProps) {

    const { id } = await params;
    
  return (
    <main className='p-8'>
        <h1 className='text-3xl font-bold'>Detail Product</h1>
        <p className='mt-4'>Product ID: {id}</p>
    </main>
  )
}

export default ProductDetailPageProps