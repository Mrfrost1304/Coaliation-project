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
            <li key={index} className='flex justify-between items-center mx-4'>
             {result}
              <img src={download} alt="download" className='cursor-pointer'/>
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