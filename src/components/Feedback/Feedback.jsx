import clsx from "clsx";
import css from "./Feedback.module.css";

export const Feedback = ({ feedback, positiveFeedback, totalFeedback }) => {
  return (
    <>
      <div>
        <p>Good: {feedback.good}</p>
        <p>Neutral: {feedback.neutral}</p>
        <p>Bad: {feedback.bad}</p>

        {totalFeedback > 0 && (
          <>
            <p>Total: {totalFeedback}</p>
            <p>Positive: {positiveFeedback}%</p>
          </>
        )}
      </div>
    </>
  );
};

export default Feedback;
