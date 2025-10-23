import Sidebar from "../../components/Sidebar/Sidebar";
import './Credits.css';

const Credits = () => {

    return (
        <div className="credits-container">

            <div className="sidebar-credit">
                <Sidebar />
            </div>

            <div className="content-credits">
                <h1>Credits Page</h1>
            </div>
        </div>
    );
}

export default Credits;