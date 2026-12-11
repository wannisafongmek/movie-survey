import { MovieList } from "./MovieList";

export function SurveyForm({
  movies,
  formValues,
  errors,
  onChangeField,
  onReset,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 p-6 sm:p-8">
      <div className="space-y-1.5">
        <label
          htmlFor="name"
          className="block text-sm font-medium text-slate-800"
        >
          ชื่อ <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="กรุณากรอกชื่อของคุณ"
          value={formValues.name}
          onChange={(e) => onChangeField("name", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
        />
        {errors.name && (
          <p className="text-xs font-medium text-red-600">{errors.name}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-800"
        >
          อีเมล <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="example@email.com"
          value={formValues.email}
          onChange={(e) => onChangeField("email", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
        />
        {errors.email && (
          <p className="text-xs font-medium text-red-600">{errors.email}</p>
        )}
      </div>

      <MovieList
        movies={movies}
        selectedMovie={formValues.selectedMovie}
        onSelectMovie={(movieTitle) => onChangeField("selectedMovie", movieTitle)}
        error={errors.movie}
      />

      <div className="space-y-1.5">
        <label
          htmlFor="comment"
          className="block text-sm font-medium text-slate-800"
        >
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={4}
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={formValues.comment}
          onChange={(e) => onChangeField("comment", e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          รีเซ็ต
        </button>

        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95"
        >
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}
