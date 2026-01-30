import Navbar from "./components/Navbar";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import JobCard from "./components/JobCard";
import { useEffect, useState } from "react";
import { collection, query, getDocs, orderBy } from "firebase/firestore";
import { db } from "./firebase.config";

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [customSearch, setCustomSearch] = useState(false);
  const [allJobs, setAllJobs] = useState([]);

  const fetchJobs = async () => {
    setCustomSearch(false);
    try {
      const q = query(collection(db, "jobs"), orderBy("postedOn", "desc"));
      const querySnapshot = await getDocs(q);

      const jobsArray = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      console.log("Jobs from Firebase:", jobsArray);

      setJobs(jobsArray);
      setAllJobs(jobsArray); // ✅ save original data
    } catch (error) {
      console.error("Firebase Error:", error);
    }
  };

  // ✅ FILTER FUNCTION
  const fetchJobsCustom = (criteria) => {
    setCustomSearch(true);
    let filtered = allJobs; // ✅ filter from original data

    if (criteria.role) {
      filtered = filtered.filter((job) => job.title === criteria.role);
    }

    if (criteria.type) {
      filtered = filtered.filter((job) => job.jobType === criteria.type);
    }

    if (criteria.location) {
      filtered = filtered.filter((job) => job.location === criteria.location);
    }

    if (criteria.experience) {
      filtered = filtered.filter(
        (job) => job.experience === criteria.experience,
      );
    }

    setJobs(filtered);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div>
      <Navbar />
      <Header />
      <SearchBar fetchJobsCustom={fetchJobsCustom} />
      {customSearch && (
        <button onClick={fetchJobs} className="flex pl-[1250px] mb-2">
          <p className="bg-blue-500 px-10 py-2 rounded-md text-white">
            Clear filters
          </p>
        </button>
      )}

      {jobs.length === 0 && <p className="text-center">No jobs found...</p>}

      {jobs.map((job) => (
        <JobCard key={job.id} {...job} />
      ))}
    </div>
  );
}
// test update
