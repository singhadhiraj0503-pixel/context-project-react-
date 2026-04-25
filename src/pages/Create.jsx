import { set, useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { useContext } from "react";
import { recepiecontext } from "../context/RecepieContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Create = () => {
  let navigate = useNavigate();
  const { data, setdata } = useContext(recepiecontext);
  const { register, handleSubmit, reset } = useForm();

  let submitHandler = (recipie) => {
    recipie.id = nanoid();
    // console.log(recipie);

    const copyData = [...data];
    copyData.push(recipie);
    setdata(copyData);
    localStorage.setItem("recipies", JSON.stringify(copyData));
    // setdata([...data, recipie]);
    toast.success("Recipie Added");
    reset();
    navigate("/recipies");
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h1 className="text-3xl font-semibold mb-6">Create a new recipe</h1>

      <form onSubmit={handleSubmit(submitHandler)} className="grid gap-4">
        <div className="grid gap-2">
          <label className="font-medium">Recipe title</label>
          <input
            placeholder="e.g. Spicy garlic noodles"
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
            {...register("title")}
          />
          <small className="text-red-500">Error</small>
        </div>

        <div className="grid gap-2">
          <label className="font-medium">Recipe description</label>
          <textarea
            placeholder="Short description of the recipe..."
            rows={3}
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
            {...register("description")}
          />
          <small className="text-red-500">Error</small>
        </div>

        <div className="grid gap-2">
          <label className="font-medium">Image</label>
          <div className="grid md:grid-cols-2 gap-3 items-start">
            <div className="grid gap-2">
              <input
                placeholder="Paste an image URL (optional)"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
                {...register("image")}
              />
              <div className="text-sm text-gray-600">Or upload a file.</div>
              <input type="file" className="w-full" />
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          <label className="font-medium">Ingredients</label>
          <textarea
            placeholder={
              "Write one ingredient per line\n- 2 eggs\n- 1 cup flour"
            }
            rows={6}
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
            {...register("ingredients")}
          />
          <small className="text-red-500">Error</small>
        </div>

        <div className="grid gap-2">
          <label className="font-medium">Instructions (how to make)</label>
          <textarea
            placeholder={
              "Write one step per line\n1. Boil water\n2. Add noodles"
            }
            rows={7}
            className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300"
            {...register("instructions")}
          />
          <small className="text-red-500">Error</small>
        </div>

        <button className="px-5 py-2.5 bg-gray-600 text-white w-fit  rounded-2xl font-semibold active:scale-[0,95]">
          Save Recepie
        </button>
      </form>
    </div>
  );
};

export default Create;
