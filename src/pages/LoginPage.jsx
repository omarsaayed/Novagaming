import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

 
  const onSubmit = (data) => {
    console.log(data);
    toast.success("Logged in successfully!");
  };

 
  const onError = (formErrors) => {
    const firstError = Object.values(formErrors)[0];
    toast.error(firstError.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">

      <Toaster position="top-center" />

      <div className="w-full max-w-sm bg-base-200 rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Log In</h1>
        <form onSubmit={handleSubmit(onSubmit, onError)} className="flex flex-col gap-4">
          {/* email */}
          <div>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+./,
                  message: "Email must contain @",
                },
              })}
              placeholder="example@gmail.com"
              className="input input-bordered w-full outline-none"
            />
            {errors.email && (
              <span className="text-error text-sm mt-1 block">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* password */}
          <div>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
              type="password"
              placeholder="Enter your password"
              className="input input-bordered w-full outline-none"
            />
            {errors.password && (
              <span className="text-error text-sm mt-1 block">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* create account */}
          <div className="flex items-center justify-center gap-1.5 text-sm mt-2">
            <span className="opacity-60">Don't have an account?</span>
            <Link
              to="/signup"
              className="text-primary font-semibold hover:underline"
            >
              Create account
            </Link>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-2">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;