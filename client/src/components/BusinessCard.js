import React from 'react';
import VStack from './common/vstack';

const BusinessCard = ({ imageSrc, name, years, address }) => {
  return (
    <VStack className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={imageSrc}
        alt={name}
        className="w-full h-40 object-cover rounded-t-lg"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{name}</h2>
        <p className="text-blue-500">{years} Years</p>
        <p className="text-gray-500">{address}</p>
        <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
          Book Now
        </button>
      </div>
    </VStack>
  );
};

export default BusinessCard;
