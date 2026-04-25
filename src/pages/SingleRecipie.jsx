import React, { useContext, useEffect, useState } from "react";
import { recepiecontext } from "../context/RecepieContext";
import { useNavigate, useParams } from "react-router-dom";
import { set, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { RiHeartLine, RiHeartFill } from "@remixicon/react";

const SingleRecipie = () => {
  const { data, setdata } = useContext(recepiecontext);
  let params = useParams();
  const recipe = data.find((recipe) => {
    return params.id == recipe.id;
  });

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: recipe?.title,
      description: recipe?.description,
      image: recipe?.image,
      ingredients: recipe?.ingredients,
      instructions: recipe?.instructions,
    },
  });

  const navigate = useNavigate();

  // console.log(data, params.id);
  // console.log(recipe);

  let updatetHandler = (recipe) => {
    const index = data.findIndex((recipe) => {
      return params.id == recipe.id;
    });
    const copydata = [...data];
    copydata[index] = { ...copydata[index], ...recipe };
    setdata(copydata);
    localStorage.setItem("recipies", JSON.stringify(copydata));
    toast.success("Recepie Updated");
  };

  // let submitHandler = (recipe) => {
  //   const index = data.findIndex((recipe) => recipe.id === params.id);

  //   // if (index === -1) return;

  //   const copydata = [...data];

  //   copydata[index] = {
  //     ...copydata[index],
  //     ...recipe,
  //   };

  //   setdata(copydata);

  //   toast.success("Recipe Updated");
  // };

  let deleteHandler = () => {
    const filterdata = data.filter((recepie) => recepie.id != params.id);
    setdata(filterdata);
    localStorage.setItem("recipies", JSON.stringify(filterdata));
    toast.success("Recepie Deleted");
    navigate("/recipies");
  };

  const [favourite, setfavourite] = useState(
    JSON.parse(localStorage.getItem("favourite")) || [],
  );

  const favouriteHandler = () => {
    const copyFav = [...favourite];
    copyFav.push(recipe);
    setfavourite(copyFav);
    // favourite.push(recipe);
    localStorage.setItem("favourite", JSON.stringify(copyFav));
  };

  const unFavouriteHandler = () => {
    const filterFav = favourite.filter((fav) => fav.id != recipe.id);
    setfavourite(filterFav);
    localStorage.setItem("favourite", JSON.stringify(filterFav));
  };

  // useEffect(() => {}, [favourite]);

  return recipe ? (
    <div className="size-full flex font-mono">
      <div className="left w-1/2 relative">
        {favourite.find((fav) => fav.id == recipe?.id) ? (
          <RiHeartFill
            onClick={unFavouriteHandler}
            className=" text-red-600 absolute right-[10%]"
            size={36}
          />
        ) : (
          <RiHeartLine
            onClick={favouriteHandler}
            className=" text-red-600 absolute right-[10%]"
            size={36}
          />
        )}

        <h1 className="text-3xl font-bold">{recipe.title}</h1>
        <h2 className="text-2xl">{recipe.description}</h2>
        <img className="size-48" src={recipe.image} alt="" />
        <h5 className="text-2xl font-semibold">{recipe.ingredients}</h5>
        <p className="text-xl font-semibold">{recipe.instructions}</p>
      </div>

      <form
        onSubmit={handleSubmit(updatetHandler)}
        className="w-1/2 grid gap-4"
      >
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
          Update Recepie
        </button>

        <button
          onClick={deleteHandler}
          className="px-5 py-2.5 bg-red-600 text-white w-fit  rounded-2xl font-semibold active:scale-[0,95]"
        >
          Delete Recepie
        </button>
      </form>
    </div>
  ) : (
    "Loading Recipe"
  );
};

export default SingleRecipie;
