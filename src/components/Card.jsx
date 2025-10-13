import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ auto }) => {
  return (
    <Link to={`/catalogo/${auto.id}`}>
      <div className="bg-gray-900 rounded-lg overflow-hidden cursor-pointer hover:shadow-lg transition">
        <img className="w-full h-48 object-cover" src={auto.imagen} alt={`${auto.marca} ${auto.modelo}`} />
        <div className="p-4">
          <h3 className="text-white font-semibold text-lg">{`${auto.marca} ${auto.modelo}`}</h3>
          <p className="text-gray-400 text-sm">{`${auto.marca}, ${auto.modelo}, ${auto.año}, ${auto.kilometraje} km`}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;