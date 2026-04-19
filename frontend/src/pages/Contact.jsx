import { useEffect, useState } from "react";
import { contactSchema } from "../validation/validation";
export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [form, setForm] = useState({
    fullName: "",

    email: "",
    phone: "",

    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = async (e) => {
    const { name, value } = e.target;

    try {
      await contactSchema.validateAt(name, { ...form, [name]: value });

      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    } catch (err) {
      setErrors((prev) => ({
        ...prev,
        [name]: err.message,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await contactSchema.validate(form, { abortEarly: false });

      setErrors({});
      setStatus("sending");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      console.log("API response:", res);

      if (res.ok) {
        setStatus("success");
        setForm({
          fullName: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");

      const validationErrors = {};

      if (err.inner && err.inner.length > 0) {
        err.inner.forEach((e) => {
          validationErrors[e.path] = e.message;
        });
      } else {
        validationErrors[err.path] = err.message;
      }

      setErrors(validationErrors);
    }
  };

  const inputClass = `w-full bg-transparent px-4 py-3 text-sm text-stone-200 font-light placeholder-stone-600 outline-none transition-all duration-200`;
  const inputStyle = {
    border: "1px solid rgba(201,168,76,0.2)",
    borderRadius: "2px",
    background: "rgba(15,30,60,0.4)",
  };
  const focusStyle = "focus:border-yellow-600";

  return (
    <div className="pt-20">
      {/* Header */}
      <section
        className="relative py-24 px-6 text-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #040A14 0%, #0A1428 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{ color: "#C9A84C", letterSpacing: "0.2em" }}
          >
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl mb-6" style={{ color: "#f0e8d8" }}>
            Contact Us
          </h1>
          <div className="section-divider w-20 mx-auto mb-6" />
          <p className="text-stone-400 font-light leading-relaxed text-lg">
            for tax expertise that delivers results.react out to us.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-5 gap-16">
        {/* Info Panel */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <div>
            <h3
              className="font-serif text-xl mb-6"
              style={{ color: "#f0e8d8" }}
            >
              Office Information
            </h3>
            <div className="flex flex-col gap-6">
              {[
                { icon: "📍", label: "Address", value: "Austin Texas" },
                { icon: "📞", label: "Phone", value: "682-208-2459" },
                {
                  icon: "✉",
                  label: "Email",
                  value: "taxyogchaudhary@gmail.com",
                },
                {
                  icon: "🕐",
                  label: "Hours",
                  value: "Monday – Friday\n9:00 AM – 6:00 PM EST",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="text-xl mt-0.5">{item.icon}</span>
                  <div>
                    <p
                      className="text-xs tracking-widest uppercase mb-1"
                      style={{ color: "#C9A84C" }}
                    >
                      {item.label}
                    </p>
                    <p className="text-sm text-stone-400 font-light whitespace-pre-line leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="section-divider" />
        </div>

        {/* Form */}
        <div className="md:col-span-3">
          <h3 className="font-serif text-xl mb-2" style={{ color: "#f0e8d8" }}>
            Send Us a Message
          </h3>
          <p className="text-sm text-stone-500 font-light mb-8">
            Fill in the form below and we'll respond within one business day.
          </p>

          {status === "success" ? (
            <div
              className="glass-card p-10 text-center"
              style={{
                borderRadius: "2px",
                borderColor: "rgba(201,168,76,0.4)",
              }}
            >
              <div className="text-4xl mb-4">✓</div>
              <h4
                className="font-serif text-xl mb-3"
                style={{ color: "#C9A84C" }}
              >
                Message Received
              </h4>
              <p className="text-stone-400 font-light text-sm">
                Thank you for reaching out. One of our attorneys will contact
                you within one business day.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 text-xs tracking-widest uppercase"
                style={{
                  color: "#C9A84C",
                  borderBottom: "1px solid rgba(201,168,76,0.3)",
                  paddingBottom: "1px",
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name row */}
              <div className="grid  gap-4">
                <div>
                  <label
                    className="block text-xs tracking-widest uppercase mb-2 font-light"
                    style={{ color: "#C9A84C" }}
                  >
                    First Name <span style={{ color: "#C9A84C" }}>*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    placeholder="Jonathan"
                    className={`${inputClass} ${focusStyle}`}
                    style={inputStyle}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-500">{errors.fullName}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2 font-light"
                  style={{ color: "#C9A84C" }}
                >
                  Email Address <span style={{ color: "#C9A84C" }}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  placeholder="you@example.com"
                  className={`${inputClass} ${focusStyle}`}
                  style={inputStyle}
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2 font-light"
                  style={{ color: "#C9A84C" }}
                >
                  Phone Number <span style={{ color: "#C9A84C" }}>*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  placeholder="+1 (212) 000-0000"
                  className={`${inputClass} ${focusStyle}`}
                  style={inputStyle}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2 font-light"
                  style={{ color: "#C9A84C" }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Briefly describe your legal matter..."
                  className={`${inputClass} ${focusStyle} resize-none`}
                  style={inputStyle}
                />
                {errors.message && (
                  <p className="text-xs text-red-500">{errors.message}</p>
                )}
              </div>

              {/* Disclaimer */}
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                By submitting this form, you acknowledge that no attorney-client
                relationship is formed until a formal engagement letter is
                signed. All communications are confidential.
              </p>


              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-4 text-sm tracking-widest uppercase font-medium transition-all duration-200 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: "linear-gradient(135deg, #C9A84C, #9A7A1E)",
                  color: "#060D1C",
                  letterSpacing: "0.15em",
                  borderRadius: "2px",
                }}
              >
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>

              {status === "error" && (
                <p className="text-xs text-center" style={{ color: "#ef4444" }}>
                  Something went wrong. Please try again or call us directly.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
