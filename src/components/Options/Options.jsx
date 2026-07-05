import clsx from "clsx";
import css from "./Options.module.css";

export const Options = ({
  options,
  onLeaveFeedback,
  totalFeedback,
  onReset,
}) => {
  return (
    <>
      <div>
        {options.map((option) => {
          return (
            <button onClick={() => onLeaveFeedback(option)} key={option}>
              {option}
            </button>
          );
        })}

        {totalFeedback > 0 && <button onClick={onReset}>Reset</button>}
      </div>
    </>
  );
};

export default Options;
