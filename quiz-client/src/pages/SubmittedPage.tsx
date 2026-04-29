import { useParams } from "react-router-dom";

const SubmittedPage = () => {
  const { name, score, total } = useParams();

  return (
    <div>
      <h1>Submitted: {name}</h1>
      <h2>
        Score: {score} / {total}
      </h2>
    </div>
  );
};

export default SubmittedPage;