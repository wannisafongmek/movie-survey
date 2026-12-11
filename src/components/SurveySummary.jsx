export function SurveySummary({ formData, onStartNew }) {
    return (
      <div className="space-y-6 p-6 sm:p-8">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
          <h2 className="text-base font-semibold text-emerald-900">
            ส่งแบบสำรวจสำเร็จแล้ว
          </h2>
          <p className="mt-1 text-sm text-emerald-700">
            ขอบคุณที่ร่วมตอบแบบสำรวจความชอบภาพยนตร์
          </p>
        </div>
  
        <dl className="space-y-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4 text-sm">
          <div>
            <dt className="text-xs font-medium text-slate-500">ชื่อ</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{formData.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">อีเมล</dt>
            <dd className="mt-0.5 font-medium text-slate-900">{formData.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">ภาพยนตร์ที่เลือก</dt>
            <dd className="mt-0.5 font-medium text-slate-900">
              {formData.selectedMovie}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-500">ความคิดเห็น</dt>
            <dd className="mt-0.5 whitespace-pre-line text-slate-800">
              {formData.comment.trim() ? formData.comment : "-"}
            </dd>
          </div>
        </dl>
  
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onStartNew}
            className="cursor-pointer rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-95"
          >
            ทำแบบสำรวจใหม่
          </button>
        </div>
      </div>
    );
  }
  