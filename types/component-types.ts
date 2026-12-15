import { Dispatch, SetStateAction } from "react";
import { DifficultyLevel, ModeType, ResultsType, Sentence } from "./types";

export type ScoreBarProps = {
  difficulty: DifficultyLevel;
  mode: ModeType;
  formatedCounter: string;
  handleDifficultyChange: (level: DifficultyLevel) => void;
  handleModeChange: (mode: ModeType) => void;
  WPM: number;
  accuracy: number;
  isRunning: boolean;
};

export type TypingAreaProps = {
  typed: string;
  isRunning: boolean;
  sentence: Sentence | null;
  handleStart: () => void;
};

export type TypingTestProps = {
  sentence: Sentence;
  typed: string;
};

export type SquareButtonProps = React.ComponentProps<"button"> & {
  children: React.ReactNode;
  fill?: boolean;
  active?: boolean;
};

export type ResultsProps = {
  WPM: number;
  accuracy: number;
  totalCorrectChars: number;
  totalErrorsChars: number;
  type: ResultsType;
  handleGoBack: () => void;
}


export type RadioDropdownProps<T extends string> = {
  list: readonly T[];
  value: T;
  handleChange: (value: T) => void;
  label?: string;
  className?: string;
};
