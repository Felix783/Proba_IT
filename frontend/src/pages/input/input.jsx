import "./input.css";
import numeIcon from "../../../assets/person.png";
export default function InputPage() {
    return (
        <div className="input-wrapper">
            <img src={numeIcon} alt="Nume" />
            <input type="text" placeholder="Full Name" />
            
            </div>
    )
}