import Navbar from "./Components/Navbar/Navbar";
import Sidebar from "./Components/SideBar/Sidebar";
import { usePatientStore } from "./store/Patient";
import DocDetailsSection from "./Components/RightSide/DocDetailsSection";
import DiagnoseHistory from "./Components/DignoseHistory/DiagnoseHistory";
import DiagnosticList from "./Components/DignosticList/DiagnosticList";
import LabResult from "./Components/RightSide/LabResult";

const App = () => {
  const { 
    loading, 
    error
  } = usePatientStore();

  if (loading) return "Loading...";
  if (error) return "Error loading data";

  return (
    <>
      <Navbar />
      <div className="w-full flex justify-center items-start px-2 lg:px-0">
        <div className="
          grid w-full lg:w-[98%]
          grid-cols-1 
          lg:grid-cols-[367px_1fr_367px]
          auto-rows-min
          items-start
          gap-x-8 gap-y-6
        ">

          {/* Left Sidebar */}
          <div className="row-start-1 row-end-3 col-start-1 col-end-2 self-start h-fit">
            <Sidebar />
          </div>

          {/* Middle Content */}
          <div className="row-start-1 row-end-2">
            <DiagnoseHistory />
          </div>
          <div className="row-start-2 row-end-3">
            <DiagnosticList></DiagnosticList>
          </div>

          {/* Right Sidebar */}
          <div className="row-start-1 row-end-2">
            <DocDetailsSection />
          </div>
          <div className="row-start-2 row-end-3">
           <LabResult></LabResult>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
