import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import JobList from './components/JobList';
import SavedJobs from './components/SavedJobs';
import Loader from './components/Loader';

function App() {
  // --- STATE VARIABLES ---
  
  // Stores all jobs fetched from the API
  const [jobs, setJobs] = useState([]);
  
  // Stores the search text entered by the user
  const [searchText, setSearchText] = useState('');
  
  // Stores the list of jobs saved by the user
  const [savedJobs, setSavedJobs] = useState([]);
  
  // Tracks current view: "all" or "saved"
  const [viewMode, setViewMode] = useState('all');
  
  // Boolean to track if data is still loading
  const [loading, setLoading] = useState(true);

  // --- API FETCHING ---

  // useEffect runs once when the component first loads
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        // Fetching data from JSONPlaceholder API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        
        // Setting the fetched data into the "jobs" state
        setJobs(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // --- HELPER FUNCTIONS ---

  // Function to add a job to the saved list (checks for duplicates)
  const saveJob = (job) => {
    // .find() checks if the job is already in savedJobs array
    const alreadySaved = savedJobs.find((item) => item.id === job.id);
    
    if (!alreadySaved) {
      // Use spread operator to add the new job to the existing list
      setSavedJobs([...savedJobs, job]);
      alert("Job saved successfully!");
    } else {
      alert("Job is already in your saved list!");
    }
  };

  // Function to remove a job from the saved list
  const removeJob = (job) => {
    // .filter() creates a new array without the specified job ID
    const updatedList = savedJobs.filter((item) => item.id !== job.id);
    setSavedJobs(updatedList);
  };

  // --- RENDER LOGIC ---

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Navigation Bar */}
      <Navbar 
        viewMode={viewMode} 
        setViewMode={setViewMode} 
        savedCount={savedJobs.length} 
      />

      <div className="max-w-6xl mx-auto mt-4">
        {/* Conditional Rendering based on viewMode */}
        {viewMode === 'all' ? (
          <>
            {/* Search Box only in "All Jobs" view */}
            <SearchBar 
              searchText={searchText} 
              setSearchText={setSearchText} 
            />
            
            {/* Show Loader if data is fetching, else show the JobList */}
            {loading ? (
              <Loader />
            ) : (
              <JobList 
                jobs={jobs} 
                saveJob={saveJob} 
                searchText={searchText} 
              />
            )}
          </>
        ) : (
          /* "Saved Jobs" view */
          <SavedJobs 
            savedJobs={savedJobs} 
            removeJob={removeJob} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
