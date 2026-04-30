import { useParams, useNavigate } from "react-router-dom";

const SubmittedPage = () => {
  const { name, score, total } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>Submitted: {name}</h1>

      <h2>
        Score: {score} / {total}
      </h2>

      <p>Your quiz has been successfully submitted.</p>

      <button onClick={() => navigate("/student")}>
        Back to Dashboard
      </button>
    </div>
  );
};

export default SubmittedPage;