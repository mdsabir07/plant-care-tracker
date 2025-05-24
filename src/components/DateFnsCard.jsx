import React from 'react';
import { format, parse } from 'date-fns';

const DateFnsCard = ({ title, date }) => {
  let parsedDate;

  if (typeof date === 'string' && date.match(/^\d{1,2}\/\d{1,2}\/\d{4}$/)) {
    parsedDate = parse(date, 'MM/dd/yyyy', new Date());
  } else {
    parsedDate = parse(date, 'yyyy-MM-dd', new Date());
  }

  if (!parsedDate || isNaN(parsedDate)) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-6 w-64">
        <h2 className="text-xl font-semibold text-center">{title}</h2>
        <p className="mt-4 text-center text-red-600">Invalid date format</p>
      </div>
    );
  }

  const formattedDate = format(parsedDate, 'MMMM dd, yyyy'); 

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 w-64">
      <h2 className="text-xl font-semibold text-center">{title}</h2>
      <p className="mt-4 text-center text-gray-600">{formattedDate}</p>
    </div>
  );
};

export default DateFnsCard;