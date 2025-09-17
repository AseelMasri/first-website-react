
// ContactMe.jsx

// ContactMe.jsx
import React, { useState } from "react";
import CustomInput from "../../shared/CustomInput.jsx";
import styles from "./contactme.module.css";

const FIELDS = [
  { name: "name",   label: "Full name",      type: "text" },
  { name: "email",  label: "Email address",  type: "email", autoComplete: "email" },
  { name: "phone",  label: "Phone number",   type: "tel",   autoComplete: "tel" },
  { name: "message",label: "Message",        textarea: true, rows: 6 },
];

export default function ContactMe() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Required";
    if (!values.email.trim()) e.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Invalid email";
    if (!values.phone.trim()) e.phone = "Required";
    if (!values.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      alert("Message sent");
      setValues({ name: "", email: "", phone: "", message: "" });
    }
  };

  // Bootstrap utilities + كلاس الموديول
  const common = {
    onChange: handleChange,
    inputClass: `border-0 border-bottom rounded-0 shadow-none ${styles.input}`,
    // لا نضيف form-label هنا لأن المكوّن نفسه يضيفها
    labelClass: `fw-semibold text-muted ${styles.label}`,
  };

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <h2 className={`text-uppercase text-center fw-bold mb-2 ${styles.heading}`}>
          Contact Me
        </h2>

        <div className={`d-flex align-items-center justify-content-center gap-3 mb-4 ${styles.divider}`}>
          <span className={styles.line} />
          <span className={styles.icon}><i className="fa-solid fa-star" /></span>
          <span className={styles.line} />
        </div>

        <form onSubmit={handleSubmit} noValidate className="mx-auto" style={{ maxWidth: 700 }}>
          {FIELDS.map((field) => (
            // مافي div إضافي بـ mb-4 عشان ما تتضاعف المسافة — المكوّن نفسه فيه mb-4
            <CustomInput
              key={field.name}
              {...common}
              {...field}
              value={values[field.name]}
              error={errors[field.name]}
            />
          ))}

        <button type="submit" className={`btn btn-lg ${styles.btnSend}`}>Send</button>
        </form>
      </div>
    </section>
  );
}




/*
import React, { useState } from "react";
import CustomInput from "../../shared/CustomInput.jsx";
import styles from "./contactme.module.css";

const FIELDS = [
  { name: "name",   label: "Full name",      type: "text" },
  { name: "email",  label: "Email address",  type: "email", autoComplete: "email" },
  { name: "phone",  label: "Phone number",   type: "tel",   autoComplete: "tel" },
  { name: "message",label: "Message",        textarea: true, rows: 6 },
];

export default function ContactMe() {
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  };

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = "Required";
    if (!values.email.trim()) e.email = "Required";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Invalid email";
    if (!values.phone.trim()) e.phone = "Required";
    if (!values.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      alert("Message sent");
      setValues({ name: "", email: "", phone: "", message: "" });
    }
  };

  const common = { onChange: handleChange, inputClass: styles.input, labelClass: styles.label };

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <h2 className={`text-uppercase ${styles.heading}`}>Contact Me</h2>
        <div className={styles.divider}>
          <span className={styles.line} />
          <span className={styles.icon}><i className="fa-solid fa-star" /></span>
          <span className={styles.line} />
        </div>

        <form onSubmit={handleSubmit} noValidate className="mx-auto" style={{ maxWidth: 700 }}>
          {FIELDS.map((field) => (
            <CustomInput
              key={field.name}
              {...common}          // ← خصائص مشتركة
              {...field}           // ← ننشر مواصفات الحقل نفسه
              value={values[field.name]}
              error={errors[field.name]}
            />
          ))}

          <button type="submit" className={`btn ${styles.btnSend}`}>Send</button>
        </form>
      </div>
    </section>
  );
}
  */