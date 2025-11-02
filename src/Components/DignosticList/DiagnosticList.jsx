import { usePatientStore } from "../../store/Patient";
import Structure from "../Structure";

const DiagnosticList = () => {
  const { selectedPatient } = usePatientStore();
  const diagnostic_list = selectedPatient
    ? selectedPatient.diagnostic_list
    : [];

  return (
    <Structure>
      <div className="h-[350px] overflow-y-auto">
        <h1 className="pb-4 pt-2 font-bold text-lg md:text-2xl">
          Diagnostic List
        </h1>

        <div className="px-2 space-y-2">
          {/* Header row */}
          <div className="hidden md:grid w-full rounded-full bg-[#F6F7F8] h-12 grid-cols-[30%_45%_25%] items-center px-4">
            <p className="text-xs md:text-sm">Problem/Diagnosis</p>
            <p className="text-center md:text-left text-xs md:text-sm">Description</p>
            <p className="text-center text-xs md:text-sm">Status</p>
          </div>

          {diagnostic_list.length === 0 ? (
            <p className="text-gray-500 mt-4 text-sm md:text-base">
              No diagnostic records available.
            </p>
          ) : (
            diagnostic_list.map((diagnosis, index) => (
              <div
                key={index}
                className="w-full py-3 grid md:grid-cols-[30%_45%_25%] items-start px-4 border-b border-gray-200 text-sm"
              >
                {/* Mobile Labels */}
                <p className="md:hidden font-semibold text-xs text-gray-500">Problem/Diagnosis:</p>
                <p>{diagnosis.name}</p>

                <p className="md:hidden font-semibold text-xs text-gray-500 mt-2">Description:</p>
                <p className="md:text-left">{diagnosis.description}</p>

                <p className="md:hidden font-semibold text-xs text-gray-500 mt-2">Status:</p>
                <p className="md:text-center">{diagnosis.status}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </Structure>
  );
};

export default DiagnosticList;
