import React from 'react';

interface TestimonialProps {
  name: string;
  role: string;
  content: string;
  project: string;
}

const Testimonial: React.FC<TestimonialProps> = ({ name, role, content, project }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-[#D4A373] to-[#2C2C2C] rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {name.charAt(0)}
            </span>
          </div>
        </div>
        
        <div className="flex-1">
          <div className="mb-2">
            <h4 className="font-cinzel font-semibold text-gray-900">{name}</h4>
            <p className="text-sm text-gray-600">{role}</p>
          </div>
          
          <blockquote className="border-l-2 border-[#D4A373] pl-4 italic text-gray-700">
            "{content}"
          </blockquote>
          
          <div className="mt-4">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Project:</span>
            <p className="text-sm font-medium text-[#2C2C2C]">{project}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
