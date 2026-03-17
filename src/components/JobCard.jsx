import React from 'react';

// JobCard component represents a single job listing
const JobCard = ({ job, onAction, actionLabel, isSavedView }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col justify-between hover:shadow-lg transition">
      <div>
        {/* Title of the job (mapped from API "title") */}
        <h3 className="text-xl font-semibold text-blue-700 capitalize mb-3">
          {job.title}
        </h3>
        {/* Description of the job (mapped from API "body") */}
        <p className="text-gray-600 line-clamp-3 mb-4">
          {job.body}
        </p>
      </div>
      
      {/* Action button: Save Job in All view, Remove Job in Saved view */}
      <button
        onClick={() => onAction(job)}
        className={`mt-4 w-full py-2 px-4 rounded font-medium transition ${
          isSavedView 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
        }`}
      >
        {actionLabel}
      </button>
    </div>
  );
};

export default JobCard;
