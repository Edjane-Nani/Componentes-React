
interface CardProps {
    text: string;
    img: string;
    title: string;
}

const Card = ({text, img, title}:CardProps) => {
  return (
    <div>
        <h1>{title}</h1>
        <img src={img} alt="" />
        <p>{text}</p>
    </div>
  );
};

export default Card;
