import React from 'react'
import Structure from '../Structure'
import { usePatientStore } from '../../store/Patient'
import download from "../../assets/Icons/download.svg";
const LabResult = () => {
   const { selectedPatient } = usePatientStore();
   const labResults = selectedPatient ? selectedPatient.lab_results : [];
  return (
   <Structure>
    <div className=''>
    <h1 className='pb-6 pt-2 font-bold text-[24px]'>Lab Results</h1>
    <div className='max-h-[245px] overflow-y-auto'>
      {labResults.length === 0 ? (
        <p className='text-gray-500'>No lab results available.</p>
      ) : (
        <ul className='space-y-4'>
          {labResults.map((result, index) => (
            <li key={index} className='flex justify-between items-center p-4 border rounded-lg'>
              <div>
                <h2 className='text-lg font-semibold'>{result.test_name}</h2>
                <p className='text-sm text-gray-600'>Date: {result.date}</p>
                <p className='text-sm text-gray-600'>Result: {result.result}</p>
              </div>
              <div>
                <button className='flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full'>

                  <img src={download} alt="Download Icon" className='w-4 h-4' />
                  Download
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}



            


    </div>
    </div>

   </Structure>
  )
}

export default LabResult