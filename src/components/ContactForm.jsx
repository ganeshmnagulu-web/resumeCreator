import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { FiSend, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import "./ContactForm.css";

/**
 * Contact form with EmailJS integration placeholder.
 * Replace SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY with your own from https://emailjs.com
 */
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    // If EmailJS is not configured, simulate success for demo purposes.
    const isConfigured = !SERVICE_ID.startsWith("YOUR_");

    try {
      if (isConfigured) {
        await emailjs.sendForm(
          SERVICE_ID,
          TEMPLATE_ID,
          formRef.current,
          PUBLIC_KEY
        );
      } else {
        await new Promise((res) => setTimeout(res, 900));
      }
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <motion.form
      ref={formRef}
      className="contact-form card"
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="contact-form__row">
        <label>
          <span>Your Name</span>
          <input
            name="name"
            value={form.name}
            onChange={onChange}
            required
            placeholder="Jane Doe"
            autoComplete="name"
          />
        </label>
        <label>
          <span>Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={onChange}
            required
            placeholder="ganesh.m.nagulu@gmail.com"
            autoComplete="email"
          />
        </label>
      </div>

      <label>
        <span>Subject</span>
        <input
          name="subject"
          value={form.subject}
          onChange={onChange}
          required
          placeholder="Let's build something great"
        />
      </label>

      <label>
        <span>Message</span>
        <textarea
          name="message"
          value={form.message}
          onChange={onChange}
          required
          rows="6"
          placeholder="Hi Ganesh, I'd love to talk about..."
        />
      </label>

      <button
        type="submit"
        className="btn btn-primary contact-form__submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          "Sending..."
        ) : (
          <>
            <FiSend /> Send Message
          </>
        )}
      </button>

      {status === "success" && (
        <motion.p
          className="contact-form__msg contact-form__msg--ok"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FiCheckCircle /> Message sent! I'll get back within 24 hours.
        </motion.p>
      )}
      {status === "error" && (
        <motion.p
          className="contact-form__msg contact-form__msg--err"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FiAlertCircle /> Something went wrong. Please email me directly.
        </motion.p>
      )}
    </motion.form>
  );
}
