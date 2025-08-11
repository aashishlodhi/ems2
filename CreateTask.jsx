import React from 'react'

const CreateTask = () => {
  return (
<div>
            <form >
            <h3>Task Title </h3>
            <input type="text" className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' placeholder='Enter task title' />
            <h3>Description</h3>
            <textarea className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' placeholder='Enter task description' rows="4"></textarea>
            <h3>Date</h3>
            <input type="date" name="" id="" className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' />

            <h3 className=''>Assign To</h3>  
             <input type="text"placeholder='employee name ' className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' />
            {/* <select className='border-2 border-gray-300 rounded-md p-2 w-full mb-4'>
                <option value="">Select Employee</option>
                <option value="employee1">Employee 1</option>
                <option value="employee2">Employee 2</option>
                <option value="employee3">Employee 3</option>
            </select> */}
            <br />
            <h3 className=''>Category </h3>

            <input type="text" placeholder='Session , dev ...etc' className='border-2 border-gray-300 rounded-md p-2 w-full mb-4' />
            <button type="submit" className='bg-emerald-500 text-white p-2 rounded-md '>Assign Task</button>
            {/* <button type="reset" className='bg-gray-500 text-white p-2 rounded-md ml-2'>Reset</button> */}

            </form>
        </div>
  )
}

export default CreateTask