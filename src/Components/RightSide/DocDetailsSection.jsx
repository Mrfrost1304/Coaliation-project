import React from "react";
import Structure from "../Structure";
import { usePatientStore } from "../../store/Patient";
import MaleIcon from "../../assets/Icons/MaleIcon.svg";
import FemaleIcon from "../../assets/Icons/FemaleIcon.svg";
import PhoneIcon from "../../assets/Icons/PhoneIcon.svg";
import InsuranceIcon from "../../assets/Icons/InsuranceIcon.svg";
import CalendarIcon from "../../assets/Icons/BirthIcon.svg";

const DocDetailsSection = () => {
  const { selectedPatient } = usePatientStore();

  if (!selectedPatient) return null;

  const genderIcon = selectedPatient.gender === "Male" ? MaleIcon : FemaleIcon;

  // Format date of birth (from "2006-08-19" to readable format)
  const formatDateOfBirth = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <Structure>
        <div className="flex flex-col justify-center items-center p-2 min-h-[600px] ">
          <img
            src={selectedPatient.profile_picture}
            alt="Doctor Profile"
            className="w-[200px] h-[200px] rounded-full object-cover"
          />
          <h1 className="text-[24px] font-semibold py-2">{selectedPatient.name}</h1>
          <div className="w-[90%] space-y-3">
            <div className="flex flex-row items-center gap-2 my-4">
              <img src={CalendarIcon} alt="Date of Birth" className="" />
              <div>
                <h1 className="text-sm">Date of Birth</h1>
                <p className="text-sm font-medium">
                  {formatDateOfBirth(selectedPatient.date_of_birth)}
                </p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={genderIcon} alt={selectedPatient.gender} className="" />
              <div>
                <h1 className="text-sm">Gender</h1>
                <p className="text-sm font-medium">
                  {selectedPatient.gender}, {selectedPatient.age} years
                </p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={PhoneIcon} alt="Phone Number" className="" />
              <div>
                <h1 className="text-sm">Phone Number</h1>
                <p className="text-sm font-medium">
                  {selectedPatient.phone_number}
                </p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={PhoneIcon} alt="Emergency Contact" className="" />
              <div>
                <h1 className="text-sm">Emergency Contact</h1>
                <p className="text-sm font-medium">
                  {selectedPatient.emergency_contact}
                </p>
              </div>
            </div>
            <div className="flex flex-row items-center gap-2">
              <img src={InsuranceIcon} alt="Insurance" className="" />
              <div>
                <h1 className="text-sm">Insurance Provider</h1>
                <p className="text-sm font-medium">
                  {selectedPatient.insurance_type}
                </p>
              </div>
            </div>
          </div>
          <button className="mt-5 bg-[#01F0D0] w-[220px] h-[41px]  rounded-full cursor-pointer">
            Show All Information
          </button>
        </div>
      </Structure>
    </>
  );
};

export default DocDetailsSection;
