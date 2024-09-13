import React from "react";
import HStack from '../components/common/hstack';
import VStack from '../components/common/vstack';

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

                <main className="flex-1 p-8">
                    <h1 className="text-2xl font-bold mb-4">Dentist</h1>
                    <HStack spacing={20} style={{ flexWrap: 'wrap' }}>
                        <VStack spacing={10} style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '16px', width: '30%' }}>
                            <img
                                src="/doctor1.jpg"
                                alt="Dr. Jane Cooper"
                                className="w-full h-40 object-cover rounded-t-lg"
                            />
                            <div className="p-4">
                                <h2 className="text-lg font-semibold">Dr. Jane Cooper</h2>
                                <p className="text-blue-500">12 Years</p>
                                <p className="text-gray-500">547 Carrington Trace Drive, Cornelius</p>
                                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
                                    Book Now
                                </button>
                            </div>
                        </VStack>

                        <VStack spacing={10} style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '16px', width: '30%' }}>
                            <img
                                src="/doctor2.jpg"
                                alt="Dr. Harry Potter"
                                className="w-full h-40 object-cover rounded-t-lg"
                            />
                            <div className="p-4">
                                <h2 className="text-lg font-semibold">Dr. Harry Potter</h2>
                                <p className="text-blue-500">20 Years</p>
                                <p className="text-gray-500">547 Carrington Trace Drive, Cornelius</p>
                                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
                                    Book Now
                                </button>
                            </div>
                        </VStack>

                        <VStack spacing={10} style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', padding: '16px', width: '30%' }}>
                            <img
                                src="/doctor3.jpg"
                                alt="Dr. Swadhin Dhakne"
                                className="w-full h-40 object-cover rounded-t-lg"
                            />
                            <div className="p-4">
                                <h2 className="text-lg font-semibold">Dr. Swadhin Dhakne</h2>
                                <p className="text-blue-500">16 Years</p>
                                <p className="text-gray-500">Near Govt Office, Talegon Pune, India</p>
                                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
                                    Book Now
                                </button>
                            </div>
                        </VStack>
                    </HStack>
                </main>
            </HStack>
        </div>
    );
}

export default Home;