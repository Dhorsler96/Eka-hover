import React from 'react';
import svgPaths from '../../imports/svg-69ma3bqw3n';

export function InteractiveLogo() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white p-4">
      {/* Square Box Container */}
      <div className="group flex aspect-square w-full max-w-[400px] cursor-pointer items-center justify-center border border-black p-8">
        <div className="relative h-[164px] w-[312px]">
          <svg
            className="block h-full w-full overflow-visible"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 312 163.842"
          >
            <g id="Group 8">
              {/* The "k" diagonal part - outlines on hover */}
              <path
                d={svgPaths.p29afe000}
                className="fill-black transition-all duration-300 ease-in-out group-hover:fill-transparent group-hover:stroke-black group-hover:stroke-[1px]"
                id="Vector"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              {/* The "a" - outlines on hover */}
              <path
                d={svgPaths.p39529b00}
                className="fill-black transition-all duration-300 ease-in-out group-hover:fill-transparent group-hover:stroke-black group-hover:stroke-[1px]"
                id="Vector_2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              {/* The "e" - outlines on hover */}
              <path
                d={svgPaths.p35422800}
                className="fill-black transition-all duration-300 ease-in-out group-hover:fill-transparent group-hover:stroke-black group-hover:stroke-[1px]"
                id="Vector_3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              
              {/* The "1" (vertical part of k) - stays solid */}
              <g
                id="Group 5"
                className="origin-center transition-transform duration-300 ease-in-out group-hover:scale-110"
                style={{ transformBox: 'fill-box' }}
              >
                <g id="Vector_4">
                  <path d={svgPaths.p1541d800} fill="black" />
                </g>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
