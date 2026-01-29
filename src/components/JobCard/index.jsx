import React from "react";
import dayjs from "dayjs";

function JobCard(props) {
  console.log("Job Data:", props);

  const today = dayjs();

  const postedDate = props.postedOn?.toDate
    ? dayjs(props.postedOn.toDate())
    : dayjs(props.postedOn);

  const diffInDays = today.diff(postedDate, "day");

  return (
    <div className="mx-40 mb-4">
      <div className="flex justify-between items-center px-6 py-4 bg-zinc-200 rounded-md border border-black shadow-lg">
        <div className="flex flex-col items-start gap-3">
          <h1 className="text-lg font-semibold">
            {props.title} - {props.company}
          </h1>

          <p>
            {props.jobType} • {props.experience} • {props.location}
          </p>

          <div className="flex flex-wrap gap-2">
            {props.skills?.map((skill, index) => (
              <p
                key={index}
                className="text-gray-500 py-1 px-2 rounded-md border border-black"
              >
                {skill}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-gray-500">
            Posted{" "}
            {diffInDays > 1 ? `${diffInDays} days` : `${diffInDays} day `} ago
          </p>

          <a href={props.job_link} target="_blank" rel="noreferrer">
            <button className="text-blue-500 border border-blue-500 px-6 py-2 rounded-md">
              Apply Now
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}

export default JobCard;
