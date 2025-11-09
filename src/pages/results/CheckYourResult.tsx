import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

interface FormData {
  givenName: string;
  surname: string;
  dateOfBirth: string;
  passportNumber: string;
}

const VALID_CREDENTIALS = [
  {
    givenName: "Jaloliddin",
    surname: "Xusainov",
    dateOfBirth: "13/04/2006",
    passportNumber: "AD1428974",
  },
];

export default function CheckYourResult() {
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setShowError(false);

    // Validate credentials against all valid credentials
    const isValid = VALID_CREDENTIALS.some(
      (credentials) =>
        data.givenName === credentials.givenName &&
        data.surname === credentials.surname &&
        data.dateOfBirth === credentials.dateOfBirth &&
        data.passportNumber === credentials.passportNumber
    );

    if (isValid) {
      // Navigate to results table
      navigate("/results/table");
    } else {
      // Show error message
      setShowError(true);
    }
  };

  useEffect(() => {
    document.title = "Check your IELTS results | IDP IELTS";
  }, []); // Re-run effect when pageTitle changes

  return (
    <>

      <div className="min-h-screen bg-[#f4f5f4] py-14">
        {/* Main Content */}
        <main className="max-w-2xl mx-auto p-12  bg-white border border-[#e3e3e2]">
          <div className="mb-8">
            <img
              src="https://image.ielts.idp.com/IELTS_Website_Rebrand/assets/home/idp_ielts_logo.svg"
              alt=""
              className="mb-8"
            />
            <h2 className="text-xl md:text-2xl font-semibold text-primary-text mb-4">
              Get your IELTS results
            </h2>
            <p className="text-xl text-primary-text leading-7 mb-6">
              Your results available online are not official. They are
              provisional only until you receive your official Test Report Form
              (TRF).
            </p>
          </div>

          {/* Error Message */}
          {showError && (
            <div className="mb-6 p-4 bg-red-50 border border-ielts-red rounded">
              <p className="text-ielts-red text-base font-medium">
                We couldn't find the result based on this data.
              </p>
              <p className="text-sm text-primary-text mt-1">
                Please check your details and try again.
              </p>
            </div>
          )}

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 border-b border-b-[#e3e3e2] pb-10"
          >
            {/* Given Name */}
            <div>
              <label
                htmlFor="givenName"
                className="block text-base font-medium text-primary-text mb-2"
              >
                Given name(s) <span className="text-ielts-red">*</span>
              </label>
              <input
                id="givenName"
                type="text"
                className={`ielts-input ${errors.givenName ? "error" : ""}`}
                placeholder="Enter your given name(s)"
                {...register("givenName", {
                  required: "Given name is required",
                })}
              />
              {errors.givenName && (
                <p className="ielts-error-text">{errors.givenName.message}</p>
              )}
            </div>

            {/* Surname */}
            <div>
              <label
                htmlFor="surname"
                className="block text-base font-medium text-primary-text mb-2"
              >
                Surname <span className="text-ielts-red">*</span>
              </label>
              <input
                id="surname"
                type="text"
                className={`ielts-input ${errors.surname ? "error" : ""}`}
                placeholder="Enter your surname"
                {...register("surname", {
                  required: "Surname is required",
                })}
              />
              {errors.surname && (
                <p className="ielts-error-text">{errors.surname.message}</p>
              )}
            </div>

            {/* Date of Birth */}
            <div>
              <label
                htmlFor="dateOfBirth"
                className="block text-base font-medium text-primary-text mb-2"
              >
                Date of birth <span className="text-ielts-red">*</span>
              </label>
              <input
                id="dateOfBirth"
                type="text"
                className={`ielts-input ${errors.dateOfBirth ? "error" : ""}`}
                placeholder="DD/MM/YYYY"
                {...register("dateOfBirth", {
                  required: "Date of birth is required",
                  pattern: {
                    value: /^\d{2}\/\d{2}\/\d{4}$/,
                    message: "Please use DD/MM/YYYY format",
                  },
                })}
              />
              {errors.dateOfBirth && (
                <p className="ielts-error-text">{errors.dateOfBirth.message}</p>
              )}
              <p className="text-sm text-placeholder-grey mt-1">
                Format: DD/MM/YYYY (e.g., 13/04/2006)
              </p>
            </div>

            {/* Passport Number */}
            <div>
              <label
                htmlFor="passportNumber"
                className="block text-base font-medium text-primary-text mb-2"
              >
                Passport number or ID number{" "}
                <span className="text-ielts-red">*</span>
              </label>
              <input
                id="passportNumber"
                type="text"
                className={`ielts-input ${
                  errors.passportNumber ? "error" : ""
                }`}
                placeholder="Enter your passport or ID number"
                {...register("passportNumber", {
                  required: "Passport or ID number is required",
                })}
              />
              {errors.passportNumber && (
                <p className="ielts-error-text">
                  {errors.passportNumber.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="ielts-button w-full"
              >
                {isSubmitting ? "Checking..." : "Check result"}
              </button>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="ielts-button-outline w-full"
            >
              Cancel
            </button>
          </form>
          <div className="flex flex-col items-center justify-center gap-4 text-center">
            <div className="images mt-12">
              <img
                src="https://image.ielts.idp.com/IELTS_Website_Rebrand/assets/home/multi-share-holders.svg"
                alt=""
                className="w-full"
              />
            </div>
            <p className="text-sm w-[400px]">
              IELTS is jointly owned by the British Council; IDP IELTS; and
              Cambridge University Press & Assessment
            </p>
          </div>
        </main>
      </div>
    </>
  );
}
