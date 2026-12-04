import "./input.css";
import personIcon from "../../../assets/person.png";
import mailIcon from "../../../assets/mail.png";
import phoneIcon from "../../../assets/phone.png";
import lockIcon from "../../../assets/lock.png";

const icons = {
    text: personIcon,
    email: mailIcon,
    telefon: phoneIcon,
    password: lockIcon,
};

export default function InputPage({ tip, holder }) {
    return (
        <div className="input-wrapper">
            <img src={icons[tip]} alt={holder} />
            <input type={tip} placeholder={holder} />
        </div>
    );
}