import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import border from "../../../assets/border.png";
import {
  candidateFormSchema,
  
  type CandidateFormData,
} from "../../../schema/CandidateSchema";
import bg from "../../../assets/o.jpg";

import { useAddCandidate } from "../../../hooks/useAddCandidate";
import BorderCard from "../../../components/BorderCard";
function CandidateForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<CandidateFormData>({
    resolver: zodResolver(candidateFormSchema) as any,
  });
  const mutation = useAddCandidate();
  const [preview, setPreview] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setValue("photo", file, { shouldValidate: true });
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data: CandidateFormData) => {
    const {age,gender,major,name,photo}=data;
    const height = Number(`${data.heightFeet}.${data.heightInches}`);

    const formattedData={
      age,
      gender,
      major,
      name,
      photo,
      height
    }
  

    mutation.mutate(formattedData, {
      onSuccess: () => {
        alert("Candidate saved successfully");
        reset();
        setPreview(null);
      },
      onError: () => {
        alert("Failed to save candidate");
      },
    });
  };

  return (
    <div
      className="w-full rounded-xl h-full hide-scrollbar overflow-hidden flex flex-col items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="w-full grid grid-cols-2 gap-2 hide-scrollbar overflow-hidden">
        {/* Preview */}
        {/* -------------------- 1. PHOTO PREVIEW SIDE -------------------- */}
        <div className="w-full h-screen bg-white rounded-r-[80px] p-10 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-6">
            {preview ? (
              <BorderCard preview={preview} border={border} />
            ) : (
              <div className="text-gray-400 font-semibold text-lg flex flex-col items-center">
                Photo Preview
              </div>
            )}
          </div>
        </div>

        {/* Form */}
        <div className="w-full h-screen flex items-center justify-center p-10">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full bg-blue-100 px-5 py-5 rounded-xl flex flex-col gap-4 shadow-md"
          >
            <h1 className="font-sans font-semibold text-xl text-gray-700">
              Add Candidate
            </h1>
            {/* photo upload */}
            <div className="relative border-2 border-dashed border-blue-400 rounded-xl p-6 text-center bg-white hover:bg-blue-50 transition duration-200">
              <input
                type="file"
                id="photo-upload"
                accept="image/*"
                onChange={handlePhotoChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center justify-center">
                <svg
                  className="w-8 h-8 text-blue-500 mb-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 16a4 4 0 01-.882-.047A5 5 0 015 13H4a4 4 0 010-8h1.293a1 1 0 00.707-.293l1.586-1.586a1 1 0 01.707-.293H16a4 4 0 014 4v7a4 4 0 01-4 4h-2M10 18v-4M12 18v-4M14 18v-4"
                  ></path>
                </svg>
                {preview ? (
                  <p className="font-semibold text-blue-600">
                    {preview.length > 50
                      ? "Image ready for upload"
                      : "Image ready for upload"}
                  </p>
                ) : (
                  <>
                    <p className="font-semibold text-gray-800">
                      Click or Drag & Drop to Upload
                    </p>
                    <p className="text-sm text-gray-500">PNG, JPG, up to 5MB</p>
                  </>
                )}
              </div>
            </div>

            {errors.photo && (
              <p className="text-red-600 text-sm -mt-3">
                {errors.photo.message}
              </p>
            )}
            {/* Name */}
            <div>
              <label htmlFor="name" className="font-semibold text-gray-800">
                Name
              </label>
              <input
                {...register("name")}
                type="text"
                id="name"
                placeholder="Enter Full Name"
                className="w-full p-2 rounded-md border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder:text-gray-400 placeholder:font-semibold text-gray-600 font-semibold"
              />
              {errors.name && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Gender */}
            <div>
              <label htmlFor="gender" className="font-semibold text-gray-800">
                Gender
              </label>
              <select
                {...register("gender")}
                id="gender"
                defaultValue=""
                className="w-full p-2 rounded-md border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-600 font-semibold  placeholder:text-gray-400 placeholder:font-semibold"
              >
                <option value="" disabled>
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {errors.gender && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.gender.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="major" className="font-semibold text-gray-800">
                Major
              </label>

              <select
                {...register("major")}
                id="major"
                defaultValue=""
                className="w-full p-2 rounded-md border border-blue-300 bg-white
               focus:outline-none focus:ring-2 focus:ring-blue-400
               text-gray-600 font-semibold"
              >
                <option value="" disabled>
                  Select Major
                </option>

                <option value="civil">Civil</option>
                <option value="architecture">Architecture</option>
                <option value="electronic">Electronic</option>
                <option value="electrical_power">Electrical Power</option>
                <option value="ceit">
                  Computer Engineering and Information Technology
                </option>
                <option value="mechanical">Mechanical</option>
                <option value="agricultural">Agricultural</option>
                <option value="cst">CST</option>
              </select>

              {errors.major && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.major.message}
                </p>
              )}
            </div>

            {/* Age and Height */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="age" className="font-semibold text-gray-800">
                  Age
                </label>
                <input
                  {...register("age")}
                  min={17}
                  max={90}
                  type="number"
                  id="age"
                  placeholder="Enter Age"
                  className="w-full p-2 rounded-md border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-600 font-semibold  placeholder:text-gray-400 placeholder:font-semibold"
                />
                {errors.age && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.age.message}
                  </p>
                )}
              </div>

              <div>
  <label className="font-semibold text-gray-800">Height</label>
  <div className="flex gap-4">
    {/* Feet input */}
    <div className="flex-1">
      <input
        {...register("heightFeet", {
          valueAsNumber: true,
          min: 4,
          max: 8,
          validate: (value) =>
            Number.isInteger(value) || "Feet must be an integer",
        })}
        type="number"
        step={1}
        min={4}
        max={8}
        placeholder="Feet"
        className="w-full p-2 rounded-md border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-600 font-semibold placeholder:text-gray-400 placeholder:font-semibold"
        id="heightFeet"
      />
      {errors.heightFeet && (
        <p className="text-red-600 text-sm mt-1">{errors.heightFeet.message}</p>
      )}
    </div>

    {/* Inches input */}
    <div className="flex-1">
      <input
        {...register("heightInches", {
          valueAsNumber: true,
          min: 0,
          max: 11,
          validate: (value) =>
            Number.isInteger(value) || "Inches must be an integer",
        })}
        type="number"
        step={1}
        min={0}
        max={11}
        placeholder="Inches"
        className="w-full p-2 rounded-md border border-blue-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-600 font-semibold placeholder:text-gray-400 placeholder:font-semibold"
        id="heightInches"
      />
      {errors.heightInches && (
        <p className="text-red-600 text-sm mt-1">{errors.heightInches.message}</p>
      )}
    </div>
  </div>
</div>

            </div>

            {/* Submit Button */}
            {mutation.isError && (
              <p className="text-red-600 mt-2">
                Error:{" "}
                {(mutation.error as Error)?.message || "Something went wrong."}
              </p>
            )}

            <button
              type="submit"
              disabled={mutation.isPending}
              className={`w-full py-3 rounded-md text-white font-semibold transition ${
                mutation.isPending
                  ? "bg-blue-200 cursor-not-allowed"
                  : "bg-blue-400 hover:bg-blue-700"
              }`}
            >
              {mutation.isPending ? "Saving..." : "Save Candidate"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CandidateForm;
