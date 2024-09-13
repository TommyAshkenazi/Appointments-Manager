import React from "react";
import HStack from '../components/common/hstack';
import VStack from '../components/common/vstack';
import BusinessCard from "../components/BusinessCard";

function Home() {
    return (
        <div className='px-8'>
            <HStack spacing={20} style={{ alignItems: 'start' }}>
                <div className="w-1/5 bg-white p-4">
                    <input
                        type="text"
                        placeholder="Type a command or search"
                        className="w-full p-2 mb-4 border border-gray-300 rounded-md"
                    />
                    <VStack spacing={10}>
                        <a href="#" className="flex items-center space-x-2 text-blue-500">
                            <i className="fas fa-tooth"></i> <span>Dentist</span>
                        </a>
                        <a href="#" className="flex items-center space-x-2">
                            <i className="fas fa-heartbeat"></i> <span>Cardiologist</span>
                        </a>
                    </VStack>
                </div>

                <div className="flex-1 p-8">
                    <h1 className="text-2xl font-bold mb-4">Dentist</h1>
                    <HStack spacing={20} style={{ flexWrap: 'wrap' }}>
                        <BusinessCard
                            imageSrc="/doctor1.jpg"
                            name="Dr. Jane Cooper"
                            years={12}
                            address="547 Carrington Trace Drive, Cornelius"
                        />
                        <BusinessCard
                            imageSrc="/doctor2.jpg"
                            name="Dr. Harry Potter"
                            years={20}
                            address="547 Carrington Trace Drive, Cornelius"
                        />
                        <BusinessCard
                            imageSrc="/doctor3.jpg"
                            name="Dr. Swadhin Dhakne"
                            years={16}
                            address="Near Govt Office, Talegon Pune, India"
                        />
                    </HStack>
                </div>
            </HStack>
        </div>
    );
}

export default Home;