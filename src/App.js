import './App.css';
import Navbar from './pages/Navbar';
import Sidebar from './pages/Sidebar';
import { Datas } from './pages/Datas';
import { Video } from './pages/Videos';

function App() {
  return (
    <div className="app-body text-white  min-vh-100" style={{ backgroundColor: "black" }}>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="flex-grow-1 p-3">
          <Datas />
<Video/>
          {/* <div className="mt-4">
            <h1>Videos Section</h1>
            <p>Display videos or main content here.</p>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default App;
