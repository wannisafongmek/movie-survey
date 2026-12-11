import { useState } from "react";
import { MOVIES } from "./constants/movies";
import { validateSurveyForm } from "./utils/validation";
import { SurveyForm } from "./components/SurveyForm";
import { SurveySummary } from "./components/SurveySummary";

const INITIAL_FORM_VALUES = {
  name: "",
  email: "",
  selectedMovie: "",
  comment: "",
};

export default function App() {
  const [formValues, setFormValues] = useState(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChangeField = (fieldName, value) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    if (errors[fieldName] || (fieldName === "selectedMovie" && errors.movie)) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        if (fieldName === "selectedMovie") delete next.movie;
        return next;
      });
    }
  };

  const handleReset = () => {
    setFormValues(INITIAL_FORM_VALUES);
    setErrors({});
    setIsSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateSurveyForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-xl bg-white shadow-md">
        <header className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-4 text-white">
          <h1 className="text-lg font-bold tracking-tight">Movie Survey</h1>
        </header>

        {isSubmitted ? (
          <SurveySummary formData={formValues} onStartNew={handleReset} />
        ) : (
          <SurveyForm
            movies={MOVIES}
            formValues={formValues}
            errors={errors}
            onChangeField={handleChangeField}
            onReset={handleReset}
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </main>
  );
}
