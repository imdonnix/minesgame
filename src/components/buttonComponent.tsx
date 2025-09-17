import React, { useRef } from 'react';

const EditFocusComponent: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleEditClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <div className="space-y-4">
      <button 
        onClick={handleEditClick} 
        className="px-4 py-2 bg-blue-500 text-white rounded-md"
      >
        Edit
      </button>
      <input
        ref={inputRef}
        type="text"
        placeholder="Focus me when editing"
        className="border-2 border-gray-300 rounded-md px-3 py-2 focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
};

export default EditFocusComponent;
