import React from "react";
import Structure from "../Structure";
import respiratory from "../../assets/Icons/respiratory.svg";
import temp from "../../assets/Icons/temperature.svg";
import HeartBPM from "../../assets/Icons/HeartBPM.svg";
import { usePatientStore } from "../../store/Patient";
import BloodPressureChart from "./BloodPressureChart";

const DiagnoseHistory = () => {
  const { selectedPatient } = usePatientStore();

  if (!selectedPatient?.diagnosis_history?.length) {
    return (
      <Structure>
        <div className="h-[520px] flex items-center justify-center">
          <p>No diagnosis history available</p>
        </div>
      </Structure>
    );
  }

  const latestDiagnosis = selectedPatient.diagnosis_history[0];

  return (
    <Structure>
      <div className="min-h-[560px]">
        <h2 className="font-semibold text-[22px] md:text-[24px] mb-4">
          Blood Pressure
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Blood Pressure Chart */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-3">
            <BloodPressureChart history={selectedPatient.diagnosis_history} />
          </div>

          {/* Cards Container */}
          {/* Respiratory Rate */}
          <div className="bg-[#E0F3FA] rounded-xl p-4">
            <img src={respiratory} alt="respiratory" className=" mb-2" />
            <p className="font-medium">Respiratory Rate</p>
            <p className="text-lg font-semibold">
              {latestDiagnosis.respiratory_rate?.value} breaths/min
            </p>
            <p className="text-sm text-gray-600">
              {latestDiagnosis.respiratory_rate?.levels}
            </p>
          </div>

          {/* Temperature */}
          <div className="bg-[#FFE6E9] rounded-xl p-4">
            <img src={temp} alt="temperature" className=" mb-2" />
            <p className="font-medium">Temperature</p>
            <p className="text-lg font-semibold">
              {latestDiagnosis.temperature?.value} °F
            </p>
            <p className="text-sm text-gray-600">
              {latestDiagnosis.temperature?.levels}
            </p>
          </div>

          {/* Heart Rate */}
          <div className="bg-[#FFE6F1] rounded-xl p-4">
            <img src={HeartBPM} alt="HeartBPM" className=" mb-2" />
            <p className="font-medium">Heart Rate</p>
            <p className="text-lg font-semibold">
              {latestDiagnosis.heart_rate?.value} BPM
            </p>
            <p className="text-sm text-gray-600">
              {latestDiagnosis.heart_rate?.levels}
            </p>
          </div>
        </div>
      </div>
    </Structure>
  );
};

export default DiagnoseHistory;
