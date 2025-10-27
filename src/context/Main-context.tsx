import { createContext } from "react";
export interface Tasks {
  title: string;
  description: string;
  id: number;
}
export type AddL = [string, string, number];

type MainContextType = {
  TaskList: Tasks[];
  setTaskList: React.Dispatch<React.SetStateAction<Tasks[]>>;
  _delete: (id: number) => void;
  _Add: () => void;
  Addtask: AddL;
  setAddtask: React.Dispatch<React.SetStateAction<AddL>>;
  IsDescOpen: boolean;
  setIsDescOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const mainContext = createContext<MainContextType | null>(null);
