import { Pen, Trash2 } from "lucide-react";
import { mainContext } from "../context/Main-context";
import { useContext, useState } from "react";
function Body() {
  const contexto = useContext(mainContext);
  const [TempDescription, setTempDescription] = useState<string>("");
  if (!contexto) return null;
  const {
    TaskList,
    setTaskList,
    _Add,
    _delete,
    setAddtask,
    Addtask,
    IsDescOpen,
    setIsDescOpen,
  } = contexto;

  return (
    <div>
      <div
        className={
          IsDescOpen
            ? "bg-slate-800 border-4 p-8 sticky top-20 left-[25%] w-[50%] h-[50%] flex items-center justify-cente"
            : "hidden"
        }
      >
        <div className="flex flex-col items-center justify w-full gap-3">
          <h1 className="text-white text-2xl">Descrição</h1>
          <h1 className="text-white">{TempDescription}</h1>
          <button
            onClick={() => {
              setIsDescOpen(false);
            }}
            className="text-white bg-red-400 p-2"
          >
            Voltar
          </button>
        </div>
      </div>
      <div className="flex flex-col justify-center  items-center gap-2">
        <div className="bg-slate-800 p-6 w-[30%]  shadow-2xl shadow-black rounded-md">
          <div className="flex justify-center">
            <h1 className="text-2xl font-serif text-white font-extrabold">
              Adicionar Tarefas
            </h1>
          </div>
          <div className="flex flex-col gap-2 ">
            <div>
              <h1 className="text-white">Nome da Tarefa:</h1>
              <input
                onChange={(e) => {
                  setAddtask([e.target.value, Addtask[1], Addtask[2]]);
                }}
                className="bg-white border-2 w-full"
                type="text"
              />
            </div>
            <div>
              <h1 className="text-white">Descrição:</h1>
              <input
                onChange={(e) => {
                  setAddtask([Addtask[0], e.target.value, Addtask[2]]);
                }}
                className="bg-white border-2 w-full"
                type="text"
              />
            </div>
            <div className="flex justify-center font-extrabold">
              <button
                onClick={() => {
                  console.log(Addtask);
                  _Add();
                }}
                className="bg-slate-200 rounded-md px-6 hover:bg-amber-300"
              >
                Adicionar
              </button>
            </div>
          </div>
        </div>
        <div className="bg-slate-800 p-6 w-[30%] shadow-2xl shadow-black rounded-md">
          <div className="text-white font-extrabold text-2xl font-serif flex flex-col item gap-2">
            <h1>Tarefas</h1>
            {TaskList.map((a) => {
              return (
                <div
                  key={a.id}
                  className="flex hover:bg-amber-300 bg-slate-700 justify-center gap-4 text-[16px]  cursor-pointer"
                >
                  <div
                    onClick={() => {
                      setTempDescription(a.description);
                      setIsDescOpen(true);
                      console.log(TempDescription);
                    }}
                    className=" ml-2 flex w-full"
                  >
                    <h1 className="text-white">{a.title}</h1>
                  </div>
                  <div className="flex  w-full justify-end">
                    <button
                      onClick={() => _delete(a.id)}
                      className=" px-4 bg-red-500"
                    >
                      <Trash2></Trash2>
                    </button>
                    <button
                      onClick={() => {
                        const newDesc = {
                          description: prompt("escreva a nova descrição") || "",
                        };
                        setTaskList((prev) =>
                          prev.map((item) =>
                            item.id === a.id ? { ...item, ...newDesc } : item
                          )
                        );
                      }}
                      className="bg-amber-700 px-2 cursor-pointer"
                    >
                      <Pen></Pen>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Body;
