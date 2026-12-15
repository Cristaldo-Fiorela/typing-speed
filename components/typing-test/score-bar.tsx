import { DIFFICULTY_LEVELS, MODE_TYPE } from "@/types/types";
import { ScoreBarProps } from "@/types/component-types";

import SquareButton from "../ui/square-button";
import { RadioDropdown } from "../ui/radio-dropdown";

const ScoreBar = ({
    difficulty,
    mode,
    formatedCounter,
    handleDifficultyChange,
    handleModeChange,
    accuracy,
    WPM,
    isRunning,
}: ScoreBarProps) => {
    return (
        <div className="flex flex-col gap-4 md:flex-row justify-between items-center border-b border-neutral-800 text-neutral-400 pb-3">
            <div className="divide-x divide-neutral-800 text-center flex">
                <h2 className="px-3">
                    WPM:{" "}
                    <span className="text-neutral-50 font-bold">{WPM}</span>
                </h2>
                <h2 className="px-3">
                    Accuracy:{" "}
                    <span
                        className={
                            !isRunning
                                ? "text-neutral-50 font-bold"
                                : accuracy === 100
                                  ? "text-green-500 font-bold"
                                  : "text-red-500 font-bold"
                        }
                    >
                        {!accuracy ? "0" : String(accuracy.toFixed(2))}%
                    </span>
                </h2>
                <h2 className="px-3">
                    Time:{" "}
                    <span
                        className={
                            isRunning
                                ? "text-yellow-400 font-bold"
                                : "text-neutral-50 font-bold"
                        }
                    >
                        0:{formatedCounter}
                    </span>
                </h2>
            </div>
            <div className="flex w-full text-center md:divide-x md:divide-neutral-800">
                <div className="flex flex-1 min-w-0 items-center px-3 md:flex-initial md:gap-3">
                    <RadioDropdown
                        list={DIFFICULTY_LEVELS}
                        value={difficulty}
                        handleChange={handleDifficultyChange}
                        label="Difficulty"
                        className="w-full md:hidden"
                    />

                    <div className="hidden items-center gap-2 md:flex">
                        <h2>Difficulty:</h2>
                        {DIFFICULTY_LEVELS.map((level) => (
                            <SquareButton
                                key={level}
                                id={level}
                                value={level}
                                className={"capitalize"}
                                active={level === difficulty}
                                onClick={() => handleDifficultyChange(level)}
                            >
                                {level}
                            </SquareButton>
                        ))}
                    </div>
                </div>

                <div className="flex flex-1 min-w-0 items-center px-3 md:flex-initial md:gap-3">
                    <RadioDropdown
                        list={MODE_TYPE}
                        value={mode}
                        handleChange={handleModeChange}
                        label="Mode"
                        className="w-full md:hidden"
                    />

                    <div className="hidden items-center gap-2 md:flex">
                        <h2>Mode:</h2>
                        {MODE_TYPE.map((m) => (
                            <SquareButton
                                key={m}
                                id={m}
                                value={m}
                                className="capitalize"
                                active={m === mode}
                                onClick={() => handleModeChange(m)}
                            >
                                {m}
                            </SquareButton>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScoreBar;
