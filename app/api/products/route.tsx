const products = [
    { id : 1, name: "Apple", price: 100},
    { id : 2, name: "Mango", price: 120},
    { id : 3, name: "Kiwi", price: 180},
]

export async function GET() {
    return Response.json({
        success: true,
        data: products

    })
    
}