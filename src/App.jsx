import { useState } from "react";
;

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);

    setTitle("");
    setDetail("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className=" flex items-start lg:w-1/2 gap-4 flex-col  p-10 ">
        <h1 className="text-4xl font-bold">Add Notes</h1>

        {/* PEHLA INPUT */}
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 w-full py-2 font-medium border-2 outline-none rounded"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        {/* DETAILED WALA INPUT */}

        <textarea
          type="text"
          className=" px-5 py-2 h-32 font-medium w-full border-2 outline-none rounded "
          placeholder="Enter Details"
          value={detail}
          onChange={(e) => {
            setDetail(e.target.value);
          }}
        />
        <button className="bg-white active:scale-95 cursor-pointer text-black font-medium w-full  px-5 py-2  outline-none rounded">
          Add Notes
        </button>
      </form>
      <div className=" lg:w-1/2 lg:border-l-2 bg-black  p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex gap-5 flex-wrap items-start justify-start h-[90%] overflow-auto mt-5">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className=" flex justify-between flex-col items-start relative h-52 w-40 rounded-xl bg-cover  text-black px-4 pt-9 pb-5  bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] ">
                <div>
                  <h3 className="leading-tight text-lg font-bold ">
                    {elem.title}
                  </h3>
                  <p className="mt-2 leading-tight text-xs font-semibold text-gray-600">
                    {elem.detail}
                  </p>
                </div>
                <button
                  onClick={() => deleteNote(idx)}
                  className="w-full bg-red-500 cursor-pointer active:scale-95 text-white rounded font-bold py-1 text-xs">
                  Delete{" "}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
