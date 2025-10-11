import React from 'react';

const Card = ({ auto }) => {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden">
        <img className="w-full h-48 object-cover" src={auto.imagen} alt={`${auto.marca} ${auto.modelo}`} />
        <div className="p-4">
            <h3 className="text-white font-semibold text-lg">{`${auto.marca} ${auto.modelo}`}</h3>
            <p className="text-gray-400 text-sm">{`${auto.marca}, ${auto.modelo}, ${auto.año}, ${auto.kilometraje} km`}</p>
        </div>
    </div>
  );
};

export default Card;