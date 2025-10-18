import Lightning from "./Lightning";
import LoginPage from "../Login/LoginPage";
import "./Lightning.css";

export default function MainPage() {
  return (
    <div className="mainContainer">
         <Lightning hue={220} xOffset={0} speed={1} intensity={1} size={1.5} />
        <div className="loginContainer">
              <LoginPage />
        </div>
    </div>

    
  );
}
