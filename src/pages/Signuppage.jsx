import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
function Signuppage() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Account created successfully!");
  };

  const onError = (formErrors) => {
    const firstError = Object.values(formErrors)[0];
    toast.error(firstError.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Toaster position="top-center/" />
      <div className="w-full max-w-sm bg-base-200 rounded-2xl p-8">
        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>
        <form
          onSubmit={handleSubmit(onSubmit, onError)}
          className="flex flex-col gap-4"
        >
          {/* name */}
          <div>
            <input
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
              })}
              type="text"
              placeholder="Enter Your Full Name"
              className="input input-bordered w-full outline-none"
            />
            {errors.name && (
              <span className="text-error text-sm mt-1 block">
                {errors.name.message}
              </span>
            )}
          </div>
          {/* eamil */}
          <div>
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/,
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
              placeholder="Password"
              className="input input-bordered w-full outline-none"
            />
            {errors.password && (
              <span className="text-error text-sm mt-1 block">
                {errors.password.message}
              </span>
            )}
          </div>
          {/* confirm password */}
          <div>
            <input
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
              type="password"
              placeholder="Confirm password"
              className="input input-bordered w-full outline-none"
            />
            {errors.confirmPassword && (
              <span className="text-error text-sm mt-1 block">
                {errors.confirmPassword.message}
              </span>
            )}
          </div>
          {/* already have account */}
          <div className="flex items-center justify-center gap-1.5 text-sm mt-2">
            <span className="opacity-60">Already have an account?</span>
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Log in
            </Link>
          </div>
          <button type="submit" className="btn btn-primary w-full mt-2">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signuppage;
