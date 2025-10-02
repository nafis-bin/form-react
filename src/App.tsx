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
    <div>
      <form onSubmit={handleSubmit(formHandler)}>
        <div>
          <label htmlFor="name">
            name: {" "}
          </label>
          <input 
            type="text" 
            id="name"
            {...register("name")}
          />
          {errors.name && (
            <span>{errors.name.message}</span>
          )}
        </div>
        <div>
          <label htmlFor="username">
            username: {" "}
          </label>
          <input 
            type="text"
            id="username"
            {...register("username")}
          />
          {errors.username && (
            <span>{errors.username.message}</span>
          )}
        </div>
        <div>
          <label htmlFor="password">
            password: {" "}
          </label>
          <input
            type="password"
            id="password"
            {...register("password")}
          />
          {errors.password && (
            <span>{errors.password.message}</span>
          )}
        </div>
        <div>
          <label htmlFor="authCode">
            authcode: {" "}
          </label>
          <input 
            type="text"
            id="authCode"
            {...register("authCode")}
          />
          {errors.authCode && (
            <span>{errors.authCode.message}</span>
          )}
        </div>
        <button type="submit">click</button>
      </form>
    </div>
  ) 
}

export default App
