import React from 'react';
import JobCard from './JobCard';

// JobList component renders a list of jobs using JobCard
const JobList = ({ jobs, saveJob, searchText }) => {
  // Filter jobs based on search text (case-insensitive)
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Conditional rendering: show message if no jobs match search */}
      {filteredJobs.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No jobs found matching "{searchText}"
        </div>
      ) : (
        /* Render a grid of JobCards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              onAction={saveJob} 
              actionLabel="Save Job" 
              isSavedView={false}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default JobList;
