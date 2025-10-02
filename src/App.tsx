import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type SubmitHandler } from "react-hook-form";
import { type SigninFormInputs, SigninFormSchema } from "./utils/types";
import { useState } from 'react';

function App() {
  const [_, setFormState] = useState<SigninFormInputs | null>(null)
  const {register, handleSubmit, formState: { errors }} = useForm<SigninFormInputs>({
    resolver: zodResolver(SigninFormSchema)
  })

  const formHandler: SubmitHandler<SigninFormInputs> = (data) => {
    setFormState(data)
    alert('success')
  }
  return (
    <div className="">
      <form onSubmit={handleSubmit(formHandler)} className="relative mx-auto my-30 w-[500px] max-sm:my-20 ring-1 ring-gray-300 
      px-8 py-8 shadow-md">
        <h1 className="text-center text-xl text-gray-700 font-bold">Form Validator</h1>
        <div className="flex items-center gap-6">
          <div className="flex flex-col mb-2">
            <label htmlFor="name" className="text-sm text-gray-500 font-medium">
              Name: {" "}
            </label>
            <input 
              className="w-[200px] ring ring-gray-200 shadow-sm p-1 rounded-sm outline-none hover:shadow-none text-sm text-gray-800"
              type="text" 
              id="name"
              {...register("name")}
            />
          </div>
          {errors.name && (
            <span className="text-red-500 font-medium">{errors.name.message}</span>
          )}
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col mb-2">
            <label htmlFor="username" className="text-sm text-gray-500 font-medium">
              Username: {" "}
            </label>
            <input 
              className="w-[200px] ring ring-gray-200 shadow-sm p-1 rounded-sm outline-none hover:shadow-none text-sm text-gray-800"
              type="text"
              id="username"
              {...register("username")}
            />
          </div>
          {errors.username && (
            <span className="text-red-500 font-medium">{errors.username.message}</span>
          )}
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col mb-2">
            <label htmlFor="password" className="text-sm text-gray-500 font-medium">
              Password: {" "}
            </label>
            <input
              className="w-[200px] ring ring-gray-200 shadow-sm p-1 rounded-sm outline-none hover:shadow-none text-sm text-gray-800"
              type="password"
              id="password"
              {...register("password")}
            />
          </div>
          {errors.password && (
            <span className="text-red-500 font-medium">{errors.password.message}</span>
          )}
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col mb-2">
            <label htmlFor="authCode" className="text-sm text-gray-500 font-medium">
              Authcode: {" "}
            </label>
            <input 
              className="w-[200px] ring ring-gray-200 shadow-sm p-1 rounded-sm outline-none hover:shadow-none text-sm text-gray-800"
              type="text"
              id="authCode"
              {...register("authCode")}
            />
          </div>
         {errors.authCode && (
            <span className="text-red-500 font-medium">{errors.authCode.message}</span>
          )}
        </div>
        <button 
          type="submit"
          className="absolute bottom-20 right-10 px-6 py-2 rounded-md ring-1 ring-gray-700 
          shadow-sm text-black bg-white hover:cursor-pointer hover:shadow-lg hover:bg-black hover:text-gray-100"
        >
          click
        </button>
      </form>
    </div>
  ) 
}

export default App
