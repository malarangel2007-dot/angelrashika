import React from "react";
import "./App.css";

const company = {
  name: "ACME Company",
  address: "123 Any Street, Metropolis, NY 10001",
  phone: "(123) 123-1234",
  email: "acme@example.com",
  website: "www.example.com",
};

const client = {
  name: "",
  address: ["34th Street, Happy Village", "Malabon, Metro Manila, 1110", "United States"],
  phone: "(312) 123-4551",
  email: "angela@example.com",
};

const services = [
  { name: "Static Website Design Layout", cost: 100 },
  { name: "CMS Website Design Layout", cost: 150 },
  { name: "Domain Name Registration (Yearly)", cost: 100 },
  { name: "Website Hosting (Yearly)", cost: 500 },
  { name: "SEO Search Engine Optimization", cost: 100 },
  { name: "Social Media Creation", cost: 100 },
  { name: "Email Services", cost: 100 },
  { name: "Support (FREE for 3 months)", cost: 250 },
];

const terms = [
  {
    title: "Domain Name",
    text: "It is a special name that identifies a website. It usually contains the chosen name for your website with name extensions such as .com or .net",
  },
  {
    title: "Web Hosting",
    text: "A place or a server where your website content is saved in order to be accessible via the World Wide Web.",
  },
  {
    title: "SEO (Search Engine Optimization)",
    text: "A technique or process used to increase visitors in your website using a natural search engine results.",
  },
  {
    title: "CMS (Content Management System)",
    text: "A software that lets you create, edit and publish website content without writing code.",
  },
];

function PurpleHeader() {
  return (
    <div className="purple-header">
      <strong>{company.name}</strong>
      <span>{company.address} | {company.phone}</span>
      <span>{company.email} | {company.website}</span>
    </div>
  );
}

function Logo() {
  return (
    <div className="logo">
      <svg viewBox="0 0 60 50" width="52" height="44" aria-hidden="true">
        <polygon points="14,4 26,11 26,25 14,32 2,25 2,11" fill="#c9b28b" />
        <polygon points="34,8 46,15 46,29 34,36 22,29 22,15" fill="#e08a2c" />
        <polygon points="40,20 52,27 52,41 40,48 28,41 28,27" fill="#a78bfa" />
      </svg>
      <span>COMPANY</span>
    </div>
  );
}

function Illustration() {
  return (
    <svg className="illustration" viewBox="0 0 300 170" aria-hidden="true">
      <path
        d="M30 90 C20 40 90 10 150 25 C210 5 280 40 270 95 C275 140 200 165 150 150 C90 165 35 140 30 90Z"
        fill="#ece8fb"
      />
      <rect x="125" y="50" width="55" height="38" rx="3" fill="#3b3f58" />
      <rect x="132" y="56" width="41" height="26" fill="#8c93b8" />
      <rect x="100" y="90" width="110" height="6" rx="2" fill="#fff" />
      <circle cx="112" cy="68" r="8" fill="#3b3f58" />
      <rect x="102" y="78" width="20" height="38" rx="6" fill="#e0654d" />
      <circle cx="198" cy="70" r="8" fill="#3b3f58" />
      <rect x="188" y="80" width="20" height="38" rx="6" fill="#5b4bd6" />
      <rect x="104" y="116" width="6" height="30" fill="#3b3f58" />
      <rect x="192" y="118" width="6" height="28" fill="#3b3f58" />
      <path d="M248 100 q-10 -25 0 -38 q10 13 0 38z" fill="#5b4bd6" />
      <path d="M248 100 q-24 -12 -22 -30 q20 6 22 30z" fill="#7b6cf0" />
      <rect x="238" y="104" width="20" height="22" rx="3" fill="#3b3f58" />
    </svg>
  );
}

function DefinitionIllustration() {
  return (
    <svg className="def-illustration" viewBox="0 0 200 150" aria-hidden="true">
      <ellipse cx="95" cy="80" rx="85" ry="60" fill="#ece8fb" />
      <rect x="55" y="25" width="30" height="22" fill="#cfc6f5" />
      <rect x="95" y="20" width="30" height="22" fill="#b9acf0" />
      <circle cx="98" cy="62" r="7" fill="#3b3f58" />
      <rect x="86" y="70" width="24" height="42" rx="6" fill="#4a4f78" />
      <rect x="88" y="112" width="8" height="26" fill="#3b3f58" />
      <rect x="100" y="112" width="8" height="26" fill="#3b3f58" />
      <path d="M170 40 q-10 18 0 36 q10 -18 0 -36z" fill="#5b4bd6" />
    </svg>
  );
}

export default function App() {
  const total = services.reduce((sum, s) => sum + s.cost, 0);

  return (
    <div className="pages">
      {/* ---------- Page 1 ---------- */}
      <section className="page">
        <PurpleHeader />
        <div className="title-band">
          <Logo />
          <h1>Web Design Quote</h1>
        </div>

        <div className="client-row">
          <div className="client-info">
            <h3 className="section-title">Client Information</h3>

            <div className="field">
              <label>Name</label>
              <p>{client.name}</p>
            </div>
            <div className="field">
              <label>Address:</label>
              {client.address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="field">
              <label>Telephone number:</label>
              <p>{client.phone}</p>
            </div>
            <div className="field">
              <label>Email address:</label>
              <p>{client.email}</p>
            </div>
          </div>
          <Illustration />
        </div>

        <h3 className="section-title services-title">Services</h3>
        <table className="services">
          <thead>
            <tr>
              <th></th>
              <th>Estimated Cost</th>
            </tr>
          </thead>
          <tbody>
            {services.map((s, i) => (
              <tr key={s.name}>
                <td>{i + 1}. {s.name}</td>
                <td className="cost">{s.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="total-row">
          <span className="total-label">Total</span>
          <span className="total-value">${total}</span>
        </div>

        <p className="thanks">
          Thank you for choosing {company.name} for your web design needs. We look
          forward to working with you!
        </p>
        <span className="page-number">1</span>
      </section>

      {/* ---------- Page 2 ---------- */}
      <section className="page">
        <PurpleHeader />
        <div className="title-band">
          <h2 className="definition-title">Definition of Terms</h2>
        </div>

        <div className="terms-top">
          <DefinitionIllustration />
          <div className="terms-col">
            {terms.slice(0, 2).map((t) => (
              <div className="term" key={t.title}>
                <h4>{t.title}</h4>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="terms-bottom">
          {terms.slice(2).map((t) => (
            <div className="term" key={t.title}>
              <h4>{t.title}</h4>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}