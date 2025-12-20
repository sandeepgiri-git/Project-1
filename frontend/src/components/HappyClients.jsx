import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { backendURL } from '../main';

const HappyClients = () => {
    const [clients, setClients] = useState(null);
    const [loading, setLoading] = useState(false);
  
    useEffect(() => {
      const getData = async () => {
        setLoading(true);
        const res = await axios.get(`${backendURL}/getclients`);
        if(res.data.success) {
          if(res.data.data.length > 0) setClients(res.data.data);
        }
        setLoading(false);
        console.log(clients)
      }
      getData();
    }, [])

  return (
    <div className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-4xl font-bold text-gray-900 mb-4">
          {loading ? "Loading..." : "Happy Clients"}
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Hear what our valued clients have to say about their experience
        </p>
        
        {!clients ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className='text-gray-500 text-lg font-medium'>
              No clients to show
            </p>
          </div>
        ) : (
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory">
              {clients.map((client, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-96 bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 snap-center group"
                >
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <svg className="w-10 h-10 text-orange-500 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Client Image */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <img 
                        src={client.image} 
                        alt={client.name}
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  
                  {/* Testimonial Text - Fixed Height */}
                  <div className="h-32 mb-6">
                    <p className="text-gray-600 text-center leading-relaxed line-clamp-5 italic">
                      "{client.description}"
                    </p>
                  </div>

                  {/* Client Info */}
                  <div className="text-center pt-6 border-t border-gray-200">
                    <h4 className="font-bold text-lg text-gray-900 mb-1">
                      {client.name}
                    </h4>
                    <p className="text-sm font-medium text-orange-600">
                      {client.designation}
                    </p>
                  </div>

                  {/* Star Rating */}
                  <div className="flex justify-center gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Scroll Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {clients.map((_, i) => (
                <div 
                  key={i}
                  className="w-2 h-2 rounded-full bg-gray-300"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .line-clamp-5 {
          display: -webkit-box;
          -webkit-line-clamp: 5;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}

export default HappyClients

// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { backendURL } from '../main';

// const HappyClients = () => {
//     const [clients, setClients] = useState(null);
//     const [loading, setLoading] = useState(false);
  
//     useEffect(() => {
//       const getData = async () => {
//         setLoading(true);
//         const res = await axios.get(`${backendURL}/getclients`);
//         if(res.data.success) {
//           if(res.data.data.length > 0) setClients(res.data.data);
//         }
//         setLoading(false);
//         console.log(clients)
//       }
//       getData();
//     }, [])

//   return (
//     <>
//       <h2 className="text-center text-2xl font-semibold text-blue-700 mb-12">
//           {loading ? "Loading":"Happy Clients"}
//         </h2>
//         {!clients ? <p className='text-black'>
//             No clients to show
//         </p> : (<div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
//             {clients.map((client, i) => (
//               <div
//                 key={i}
//                 className="min-w-[300px] bg-gray-50 p-6 rounded-xl shadow-sm"
//               >
//                 <div className="h-10 w-10 rounded-full bg-gray-300 mb-4" />
//                 <img src={client.image} alt="img" />
//                 <p className="text-sm text-gray-600 mb-4">
//                   {client.description}
//                 </p>
//                 <p>{client.designation}</p>
//                 <h4 className="font-semibold">{client.name}</h4>
//               </div>
//             ))}
//         </div>)}
//     </>
//   )
// }

// export default HappyClients
