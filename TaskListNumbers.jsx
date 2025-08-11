import React from 'react'

const TaskListNumbers = () => {
  return (
    <div className='flex mt-10 w[45%] screen gap-5 justify-between'>
        <div className='p-10 rounded-xl w-1/2 px-6 py-9 bg-red-400' >
        <h2 className='text-3xl font-semibold'>  0</h2>
        <h3 className='text-xl font-medium' > New Task</h3>

        </div>
        <div className='p-10 rounded-xl w-1/2 px-6 py-9 bg-blue-400' >
        <h2 className='text-3xl font-semibold'>  0</h2>
        <h3 className='text-xl font-medium' > New Task</h3>

        </div>
        <div className='p-10 rounded-xl w-1/2 px-6 py-9 bg-green-400' >
        <h2 className='text-3xl font-semibold'>  0</h2>
        <h3 className='text-xl font-medium' > New Task</h3>

        </div>
        <div className='p-10 rounded-xl w-1/2 px-6 py-9 bg-yellow-400' >
        <h2 className='text-3xl font-semibold'>  0</h2>
        <h3 className='text-xl font-medium' > New Task</h3>

        </div>
    </div>

  )
}

export default TaskListNumbers