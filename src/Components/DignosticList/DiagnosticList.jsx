import { usePatientStore } from "../../store/Patient";
import Structure from "../Structure";

const DiagnosticList = () => {
  const { selectedPatient } = usePatientStore();
  const diagnostic_list = selectedPatient
    ? selectedPatient.diagnostic_list
    : [];
  return (
    <>
      <Structure>
      <div className="max-h-[400px] overflow-y-auto">
  <h1 className="pb-6 pt-2 font-bold text-[24px]">Diagnostic List</h1>

  <div className="px-2">
    <div className="w-full rounded-full bg-[#F6F7F8] h-13 grid grid-cols-[30%_45%_25%] items-center px-4">
      <p>Problem/Diagnosis</p>
      <p>Description</p>
      <p className="text-center">Status</p>
    </div>

    {diagnostic_list.length === 0 ? (
      <p className="text-gray-500 mt-4">
        No diagnostic records available.
      </p>
    ) : (
      diagnostic_list.map((diagnosis, index) => (
        <div
          key={index}
          className="w-full py-3 grid grid-cols-[30%_45%_25%] items-center px-4 border-b border-gray-200"
        >
          <p>{diagnosis.problem}</p>
          <p>{diagnosis.description}</p>
          <p className="text-center">{diagnosis.status}</p>
        </div>
      ))
    )}
  </div>
</div>

      </Structure>
    </>
  );
};

export default DiagnosticList;
