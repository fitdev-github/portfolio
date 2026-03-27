import React from "react";

export default function Timeline() {
  const data = [
    {
      id: 1,
      position: "WEB DEVELOPER",
      date: "Febuary 20 - Current",
      company: "Deligt Solution Ltd. | Bangkok, Thailand",
      details: `I have been working at this company over 2 years, My position is web
      developer, Most of my website is web static content.`,
    },
    {
      id: 2,
      position: "FRONTEND DEVELOPER",
      date: "Feb 20 - Current",
      company: "Issac Ltd.(Internship) | Bangkok, Thailand",
      details: `I have been working at this company over 2 years, My position is web
      developer, Most of my website is web static content.`,
    },
  ];

  return (
    <ol className="items-center sm:flex">
      {data.map((item) => (
        <li key={item.id} className="relative mb-6 sm:mb-0">
          <div className="flex items-center">
            <div className="flex z-10 justify-center items-center w-6 h-6 bg-blue-200 rounded-full ring-0 ring-white dark:bg-blue-900 sm:ring-8 dark:ring-gray-900 shrink-0">
              <svg
                className="w-3 h-3 text-blue-600 dark:text-blue-300"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                  clip-rule="evenodd"
                ></path>
              </svg>
            </div>
            <div className="hidden sm:flex w-full bg-gray-200 h-0.5 dark:bg-gray-700"></div>
          </div>
          <div className="mt-3 sm:pr-8 w-96">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {item.position}
            </h3>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
              {item.date}
            </time>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
              {item.company}
            </time>
            <p className="text-base font-normal text-gray-500 dark:text-gray-400">
              {item.details}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
