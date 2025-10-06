// import React, { useState } from "react";
import { nanoid } from "nanoid";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const Create = (props) => {
  const todos = props.todos;
  const settodos = props.settodos;
  // const [title, settitle] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submithandler = (data) => {
    data.isCompleted = false;
    data.id = nanoid();
    let copytodos = [...todos];
    copytodos.push(data);
    settodos(copytodos);
    toast.success("Todo created!");
    reset();

    // e.preventDefault();
    // const newUser = {
    //   id: nanoid(),
    //   // title,
    //   iscompleted: false,
    // };
    // let copytodos = [...todos];
    // copytodos.push(newUser);
    // settodos(copytodos);
    // console.log(todos);
    // settitle("");
  };

  return (
    <div className="w-[60%] p-20 ">
      <form onSubmit={handleSubmit(submithandler)}>
        <h1 className="text-6xl  font-thin mb-20  ">
          Set <span className="text-red-400">Reminders</span> <br /> For Task
        </h1>
        <input
          className="border-b w-full text-2xl font-thin  outline-0 "
          type="text"
          placeholder="Enter title"
          {...register("title", { required: "title can not be empty" })}
          // onChange={(e) => settitle(e.target.value)}
          // value={title}
        />
        <small className="text-red-400 font-thin ">
          {errors?.title?.message}
        </small>
        <br />
        <button className="text-2xl px-10 py-2 rounded border mt-15  active:scale-95 transition transform duration-10">
          Create Todo
        </button>
      </form>
    </div>
  );
};

export default Create;
