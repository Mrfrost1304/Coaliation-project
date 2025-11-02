import DotMenu4 from "../../assets/Icons/dotmenu/dotmenu4.png";
import { usePatientStore } from "../../store/Patient";

const DocCard = ({ patient }) => {
  const { selectedPatientName, setSelectedPatientName } = usePatientStore();
  const active = selectedPatientName === patient.name;

  const handleSelect = () => {
    setSelectedPatientName(patient.name);
  };

  return (
    <div
      onClick={handleSelect}
      className={`flex items-center justify-between py-3 pr-6 cursor-pointer rounded-lg
      ${active ? "bg-blue-50" : "hover:bg-gray-100"}`}
    >
      <div className="flex items-center gap-3 justify-between">
        <img
          src={patient.profile_picture}
          alt={patient.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <h3 className="text-sm font-semibold text-gray-900">{patient.name}</h3>
          <p className="text-xs text-gray-500">
            {patient.gender}, {patient.age}
          </p>
        </div>
       
      </div>
        <img src={DotMenu4} alt="Dot Menu" className="cursor-pointer rotate-90" />

     
    </div>
  );
};

export default DocCard;
