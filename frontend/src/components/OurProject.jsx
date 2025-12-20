import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { backendURL } from '../main';

const OurProject = () => {
  const [projects, setProjects] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const res = await axios.get(`${backendURL}/getprojects`);
      if(res.data.success) {
        if(res.data.data.length > 0) setProjects(res.data.data);
      }
      setLoading(false);
      console.log(projects)
    }
    getData();
  }, [])

  
  return (
    <div className="py-16 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-4xl font-bold text-gray-900 mb-4">
          {loading ? "Loading..." : "Our Projects"}
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore our portfolio of exceptional real estate projects
        </p>
        
        {projects == null ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <p className='text-gray-500 text-lg font-medium'>
              No projects to display
            </p>
          </div>
        ) : (
          <div className="relative">
            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory">
              {projects.map((project, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group snap-center"
                >
                  {/* Image Container - Fixed Height */}
                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
                    <img 
                      src={project.image} 
                      alt={project.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  {/* Content Container - Fixed Height */}
                  <div className="p-6 h-52 flex flex-col">
                    <h3 className="font-bold text-xl text-gray-900 mb-3 line-clamp-2">
                      {project.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                    <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                      Read More
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Scroll Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {projects.map((_, i) => (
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
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}

export default OurProject

// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { backendURL } from "../main";

// const OurProject = () => {
//   const [projects, setProjects] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const getData = async () => {
//       setLoading(true);
//       const res = await axios.get(`${backendURL}/getprojects`);
//       if (res.data.success) {
//         if (res.data.data.length > 0) setProjects(res.data.data);
//       }
//       setLoading(false);
//       console.log(projects);
//     };
//     getData();
//   }, []);

//   return (
//     <>
//       <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide px-2">
//         {projects && projects.map((project, i) => (
//           <div
//             key={i}
//             className="min-w-[300px] max-w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
//           >
//             {/* Image */}
//             <div className="h-44 w-full overflow-hidden rounded-t-2xl">
//               <img
//                 src={project.image}
//                 alt={project.name}
//                 className="h-full w-full object-cover hover:scale-105 transition duration-300"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-5 flex flex-col flex-grow">
//               <h3 className="font-semibold text-lg text-gray-900 mb-2 line-clamp-1">
//                 {project.name}
//               </h3>

//               <p className="text-sm text-gray-600 line-clamp-3 flex-grow">
//                 {project.description}
//               </p>

//               <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-sm font-medium transition">
//                 Read More
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// };

// export default OurProject;
