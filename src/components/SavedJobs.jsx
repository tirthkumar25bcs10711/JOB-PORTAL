import React from 'react';
import JobCard from './JobCard';

// SavedJobs component displays the list of jobs saved by the user
const SavedJobs = ({ savedJobs, removeJob }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Title for the saved jobs view */}
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Your Saved Jobs
      </h2>

      {/* Conditional rendering: show message if savedJobs list is empty */}
      {savedJobs.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          Your saved list is empty. Go browse some jobs!
        </div>
      ) : (
        /* Render a grid of JobCards with the "Remove Job" action */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedJobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              onAction={removeJob} 
              actionLabel="Remove Job" 
              isSavedView={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
