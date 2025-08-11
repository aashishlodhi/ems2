import React from 'react'

const ClearStorage = () => {
  const handleClear = () => {
    localStorage.clear();
    alert("LocalStorage cleared!");
  };

  return (
    <div>
      <button 
        onClick={handleClear}
        className="bg-emerald-600 text-white px-4 py-2 rounded-full"
      >
        Clear LocalStorage
      </button>
    </div>
  )
}

export default ClearStorage