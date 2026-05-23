import { useState } from "react";
import "./App.css";
import NavigationBar from "./components/NavigationBar";
import ContainerList from "./components/ContainerList";
import ImageList from "./components/ImageList";

function App() {
  const [activeTab, setActiveTab] = useState<"containers" | "images">("containers");

  return (
    <div>
      <NavigationBar activeTab={activeTab} setActiveTab={setActiveTab}/>
      <div className="content">
        {activeTab === "containers" ? <ContainerList/> : <ImageList/>}
      </div>
    </div>
  )
}

export default App;
