"use client"

import React, {useState} from 'react'

function Counter() {
    const [count, setCount] = useState(0);

  return (
    <div className='rounded-lg border p-4'>
        <p className='text-x;'>Amount: {count}</p>

        <button onClick={() => setCount(count + 1)}
            className='mt-4 rounded bg-black px-4 py-2 text-white'>เพิ่มจำนวน
        </button>
    </div>
  )
}

export default Counter