
import { useState } from 'react'
import './ContactForm.css'

import callIcon from '../../assets/common/icons/fluent_call-24-regular.svg'
import locationIcon from '../../assets/common/icons/hugeicons_location-08.svg'
import mailIcon from '../../assets/common/icons/hugeicons_mail-edit-01.svg'
import mailIconSecondary from '../../assets/common/icons/streamline-flex_inbox-open.svg'
import locationSecondaryIcon from '../../assets/common/icons/fluent_location-arrow-12-regular.svg'


const contactDetails = [
  {
    icon: callIcon,
    label: 'Call us',
    value: '+91 1234567890',
  },
  {
    icon: mailIcon,
    label: 'Mail Address',
    value: 'info@qpicproductions.com',
  },
  {
    icon: locationIcon,
    label: 'Google Map Address',
    value: 'Under Hotel Alexa, Qpic production...',
  },
]

export default function ContactForm({ variant = 'section', onClose }) {
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    social: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className={`contact-form ${
        variant === 'popup' ? 'contact-form--popup' : ''
      }`}
    >
      {variant === 'popup' && (
        <button
          type="button"
          className="contact-form__close"
          onClick={onClose}
          aria-label="Close contact form"
        >
          ✕
        </button>
      )}

      {/* LEFT SECTION */}
      <div className="contact-form__left">

        <div className="contact-form__badge">
          <span className="contact-form__badge-icon">
            <img src={mailIconSecondary} alt="" />
          </span>
          Contact
        </div>

        <div className="contact-form__heading">
          <h3 className="contact-form__title">Get in touch</h3>

          <p className="contact-form__subtitle">
            Have questions or ready to transform your
            business with super performance...
          </p>
        </div>

        {/* CONTACT DETAILS */}
        <ul className="contact-form__details">
          {contactDetails.map((item) => (
            <li key={item.label} className="contact-form__detail">

              {/* LEFT ICON - Original SVG */}
              <img
                src={item.icon}
                alt={item.label}
                className="contact-form__detail-icon"
              />

              <div className="contact-form__detail-content">
                <p className="contact-form__detail-label">
                  {item.label}
                </p>

                <p className="contact-form__detail-value">
                  {item.value}
                </p>
              </div>

              {/* RIGHT ICON - Location Secondary SVG */}
              <img
                src={locationSecondaryIcon}
                alt=""
                aria-hidden="true"
                className="contact-form__detail-arrow"
              />

            </li>
          ))}
        </ul>
      </div>

      {/* RIGHT SECTION */}
      <form className="contact-form__right" onSubmit={handleSubmit}>

        <input
          className="contact-form__input"
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <div className="contact-form__row">
          <input
            className="contact-form__input"
            type="tel"
            name="mobile"
            placeholder="Mobile No."
            value={form.mobile}
            onChange={handleChange}
            required
          />

          <input
            className="contact-form__input"
            type="email"
            name="email"
            placeholder="Mail Add."
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <input
          className="contact-form__input"
          type="text"
          name="social"
          placeholder="Social Media Link"
          value={form.social}
          onChange={handleChange}
        />

        <textarea
          className="contact-form__input contact-form__textarea"
          name="message"
          placeholder="Message"
          rows={4}
          value={form.message}
          onChange={handleChange}
        />

        <button className="contact-form__submit" type="submit">
          {submitted ? 'Thank you!' : 'Submit'}
        </button>

      </form>
    </div>
  )
}
