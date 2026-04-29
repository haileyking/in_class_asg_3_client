import type { MultipleChoiceQuestion } from "../types";

interface Props {
  question: MultipleChoiceQuestion;
  onAnswer: (answer: number) => void;
}

const MultipleChoiceQuestionComponent = ({ question, onAnswer }: Props) => {
  return (
    <div>
      <h3>{question.question}</h3>
      {question.options.map((option, index) => (
        <button key={index} onClick={() => onAnswer(index)}>
          {option}
        </button>
      ))}
    </div>
  );
};

export default MultipleChoiceQuestionComponent;