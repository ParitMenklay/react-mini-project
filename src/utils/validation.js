
export const validateMovieForm = (name, email, selectedMovie) => {
    const errors = {};
  
    if (!name.trim()) {
      errors.name = "โปรดใส่ชื่อของคุณ";
    }
  
    if (!email.trim()) {
      errors.email = "โปรดใส่อีเมลของคุณ";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }
  
    if (!selectedMovie) {
      errors.selectedMovie = "กรุณาเลือกหนังที่คุณชอบ";
    }
  
    return errors;
  };