const contactOptions = [
  {
    label: 'Email',
    value: 'hello@routingstudio.dev',
  },
  {
    label: 'Office',
    value: 'React Lab, Frontend Avenue',
  },
  {
    label: 'Response',
    value: 'Usually within 24 hours',
  },
]

function Contact() {
  return (
    <section className="page contact-page">
      <div className="intro-panel">
        <p className="eyebrow">Contact Route</p>
        <h1>Reach the frontend team.</h1>
        <p>
          This page is another routed component. The form is styled for the UI
          demo and can later be connected to validation or an API.
        </p>
      </div>

      <div className="contact-layout">
        <form className="contact-form">
          <label>
            Full name
            <input type="text" placeholder="Enter your name" />
          </label>
          <label>
            Email address
            <input type="email" placeholder="name@example.com" />
          </label>
          <label>
            Message
            <textarea rows="5" placeholder="Write your message"></textarea>
          </label>
          <button type="button">Send Message</button>
        </form>

        <aside className="contact-card">
          {contactOptions.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}

export default Contact
