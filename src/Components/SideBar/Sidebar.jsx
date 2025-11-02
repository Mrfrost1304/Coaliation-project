
import Structure from "../Structure";
import DocCard from "./DocCard";
import { usePatientStore } from "../../store/Patient";

const Sidebar = () => {
  const { patients } = usePatientStore();
  
  return (
    <>
      <Structure>
      <h2 className="pb-6 pt-2 font-bold text-[24px]">Patients</h2>
        <div className="max-h-[300px] lg:max-h-[920px] overflow-y-auto">
       

          <ul className="space-y-1">
            {patients.map((patient) => (
              <DocCard
                key={patient.name}
                patient={patient}
              />
            ))}
          </ul>
        </div>
      </Structure>
    </>
  );
};

export default Sidebar;
