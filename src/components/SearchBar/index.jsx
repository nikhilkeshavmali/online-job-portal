import React from "react";

function SearchBar({ fetchJobsCustom }) {
  const [jobCriteria, setJobCriteria] = React.useState({
    role: "",
    type: "",
    location: "",
    experience: "",
  });

  const handleChange = (e) => {
    setJobCriteria((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const search = async () => {
    fetchJobsCustom(jobCriteria);
  };

  return (
    <div className="flex gap-4 my-10 justify-center px-10">
      {/* Job Role */}
      <select
        onChange={handleChange}
        name="role"
        value={jobCriteria.role}
        className="w-64 py-3 pl-4 bg-zinc-200 font-semibold rounded-md"
      >
        <option value="">Job Role</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Backend Developer">Backend Developer</option>
        <option value="Full Stack Developer">Full Stack Developer</option>
        <option value="Android Developer">Android Developer</option>
        <option value="iOS Developer">iOS Developer</option>
      </select>

      {/* Job Type */}
      <select
        onChange={handleChange}
        name="type"
        value={jobCriteria.type}
        className="w-64 py-3 px-4 bg-zinc-100 font-semibold rounded-md"
      >
        <option value="">Job Type</option>
        <option value="Full Time">Full Time</option>
        <option value="Part Time">Part Time</option>
        <option value="Internship">Internship</option>
        <option value="Remote">Remote</option>
      </select>

      {/* Location */}
      {/* Location */}
      <select
        onChange={handleChange}
        name="location"
        value={jobCriteria.location}
        className="w-64 py-3 px-4 bg-zinc-100 font-semibold rounded-md"
      >
        <option value="">Location</option>
        <option value="In-Office">In-Office</option>
        <option value="Remote">Remote</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      {/* Experience */}
      <select
        onChange={handleChange}
        name="experience"
        value={jobCriteria.experience}
        className="w-64 py-3 px-4 bg-zinc-100 font-semibold rounded-md"
      >
        <option value="">Experience</option>
        <option value="Fresher">Fresher</option>
        <option value="1-2 Years">1-2 Years</option>
        <option value="3-5 Years">3-5 Years</option>
        <option value="5+ Years">5+ Years</option>
      </select>

      {/* Search Button */}
      <button
        onClick={search}
        className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition"
      >
        Search Jobs
      </button>
    </div>
  );
}

export default SearchBar;
