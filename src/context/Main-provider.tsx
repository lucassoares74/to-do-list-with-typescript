import { useState } from "react";
import { mainContext } from "./Main-context";
import type { ReactNode } from "react";
import type { Tasks, AddL } from "./Main-context";

type MainProviderProps = {
  children: ReactNode;
};

export function MainProvider({ children }: MainProviderProps) {
  const [TaskList, setTaskList] = useState<Tasks[]>([
    { title: "Primeira Tarefa", description: "Primeira tarefa criada", id: 1 },
    { title: "Segunda Tarefa", description: "Segunda tarefa criada", id: 2 },
    { title: "Terceira Tarefa", description: "Terceira tarefa criada", id: 3 },
    { title: "Quarta Tarefa", description: "Quarta tarefa criada", id: 4 },
    { title: "Quinta Tarefa", description: "Quinta tarefa criada", id: 5 },
    { title: "Sexta Tarefa", description: "Sexta tarefa criada", id: 6 },
    { title: "Sétima Tarefa", description: "Sétima tarefa criada", id: 7 },
    { title: "Oitava Tarefa", description: "Oitava tarefa criada", id: 8 },
    { title: "Nona Tarefa", description: "Nona tarefa criada", id: 9 },
    { title: "Décima Tarefa", description: "Décima tarefa criada", id: 10 },
    {
      title: "Décima Primeira Tarefa",
      description: "Décima primeira tarefa criada",
      id: 11,
    },
    {
      title: "Décima Segunda Tarefa",
      description: "Décima segunda tarefa criada",
      id: 12,
    },
    {
      title: "Décima Terceira Tarefa",
      description: "Décima terceira tarefa criada",
      id: 13,
    },
    {
      title: "Décima Quarta Tarefa",
      description: "Décima quarta tarefa criada",
      id: 14,
    },
    {
      title: "Décima Quinta Tarefa",
      description: "Décima quinta tarefa criada",
      id: 15,
    },
    {
      title: "Décima Sexta Tarefa",
      description: "Décima sexta tarefa criada",
      id: 16,
    },
    {
      title: "Décima Sétima Tarefa",
      description: "Décima sétima tarefa criada",
      id: 17,
    },
    {
      title: "Décima Oitava Tarefa",
      description: "Décima oitava tarefa criada",
      id: 18,
    },
    {
      title: "Décima Nona Tarefa",
      description: "Décima nona tarefa criada",
      id: 19,
    },
    { title: "Vigésima Tarefa", description: "Vigésima tarefa criada", id: 20 },
  ]);

  const [Addtask, setAddtask] = useState<AddL>(["", "", 0]);
  const [IsDescOpen, setIsDescOpen] = useState<boolean>(false);

  function _delete(id: number) {
    console.log("clicado");
    const newList = TaskList.filter((a) => a.id !== id);
    console.log(newList);
    setTaskList(newList);
  }

  function _Add() {
    const novaTarefa = {
      title: Addtask[0],
      description: Addtask[1],
      id: Math.floor(Math.random() * 1001),
    };

    setTaskList([...TaskList, novaTarefa]);
  }

  return (
    <mainContext.Provider
      value={{ TaskList, setTaskList, _delete, _Add, Addtask, setAddtask,IsDescOpen, setIsDescOpen }}
    >
      {children}
    </mainContext.Provider>
  );
}
