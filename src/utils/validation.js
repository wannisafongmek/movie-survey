export function validateSurveyForm({ name, email, selectedMovie }) {
    const errors = {};
  
    if (!name.trim()) {
      errors.name = "โปรดใส่ชื่อของคุณ";
    }
  
    if (!email.trim()) {
      errors.email = "โปรดใส่อีเมลของคุณ";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }
  
    if (!selectedMovie) {
      errors.movie = "กรุณาเลือกหนังที่คุณชอบ";
    }
  
    return errors;
  }
  