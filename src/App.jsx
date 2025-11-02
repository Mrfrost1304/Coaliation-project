import Navbar from "./Components/Navbar/Navbar";
import Sidebar from "./Components/SideBar/Sidebar";
import { usePatientStore } from "./store/Patient";
import DocDetailsSection from "./Components/RightSide/DocDetailsSection";
import DiagnoseHistory from "./Components/DignoseHistory/DiagnoseHistory";
import DiagnosticList from "./Components/DignosticList/DiagnosticList";
import LabResult from "./Components/RightSide/LabResult";

const App = () => {
  const { loading, error } = usePatientStore();

  if (loading) return "Loading...";
  if (error) return "Error loading data";

  return (
    <>
      <Navbar />
      <div className="w-full flex flex-col lg:flex-row justify-center items-start px-5 lg:px-5 pt-2 gap-6 lg:gap-10">
        {/* Sidebar - Mobile First */}
        <div className="order-1 lg:order-0 w-full lg:w-[376px] lg:h-[1050px]">
          <Sidebar />
        </div>

        {/* Middle Section */}
        <div className="order-3 lg:order-0 w-full lg:w-[766px] h-auto lg:h-[1050px] flex flex-col gap-6 lg:gap-10">
          <DiagnoseHistory />
          <DiagnosticList />
        </div>

        {/* Right Section */}
        <div className="order-2 lg:order-0 w-full lg:w-[376px] h-auto lg:h-[1050px] flex flex-col gap-6 lg:gap-10">
          <DocDetailsSection />
          <LabResult />
        </div>
      </div>
    </>
  );
};

export default App;
