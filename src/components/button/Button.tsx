import "./button.css"
interface ButtonProps {
    text: string;
    img: string;
}

const Button = ({text} : ButtonProps ) => {
    return <button className="btn">
       {text}

    </button>
}



export default Button

