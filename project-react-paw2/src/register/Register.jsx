import {zodResolver} from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";
import registerSchema from "./schemas/Register-schema";

const Register = () => {

  const {register,
    handleSubmit,
    formState: {errors},
    } = useForm({
      resolver: zodResolver(registerSchema)
    })

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md  bg-white min-w-1.5 ">
        <div className="card-body">
          <h2 className="card-title">Ini adalah halaman register</h2>
          <p>Silahkan Lengkapi Form Dibawah ini</p>
          <form onSubmit={handleSubmit(console.log)}className="space-y-3">
            <label className="floating-label ">
              <span>Full Name</span>
              <input
                type="text"
                placeholder="Full Name"
                className="input input-md"
                {...register('username')}
              />
            </label>
            <label className="floating-label ">
              <span>Email</span>
              <input
                type="text"
                placeholder="Email"
                className="input input-md"
                
              />
            </label>
            <label className="floating-label ">
              <span>Password</span>
              <input
                type="text"
                placeholder="Password"
                className="input input-md"
              />
            </label>
            <button type= "submit" className="flex btn btn-primary">
              Buat Akun
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
