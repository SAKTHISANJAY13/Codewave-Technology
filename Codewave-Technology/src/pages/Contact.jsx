import { useState } from "react";
import styled from "styled-components";
import Section from "../components/Section";
import Footer from "../components/Footer";

const Wrap = styled.div`
  background: #0b0f17;
  color: #eaf2ff;
  padding: 110px 28px 120px;
  max-width: 700px;
  margin: auto;
`;

const Title = styled.h1`
  font-size: 46px;
  font-weight: 900;
  text-align: center;
  margin-bottom: 40px;
`;

const Label = styled.label`
  font-size: 17px;
  margin-top: 16px;
  display: block;
  color: #d5e0f0;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px;
  margin-top: 6px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 12px;
  color: white;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: #3b82f6;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  height: 120px;
  padding: 14px;
  margin-top: 6px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 12px;
  color: white;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: #9333ea;
  }
`;

const Button = styled.button`
  margin-top: 26px;
  width: 100%;
  padding: 14px;
  background: #2563eb;
  border: none;
  border-radius: 14px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  color: white;
  transition: 0.3s;

  &:hover {
    background: #1d4ed8;
    transform: scale(1.03);
  }
`;

const Message = styled.p`
  text-align: center;
  margin-top: 12px;
  color: ${props => (props.error ? "red" : "lightgreen")};
  font-size: 16px;
`;

export default function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [enquiry, setEnquiry] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async () => {
    setMsg("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, enquiry }),
      });

      const data = await res.json();

      if (res.ok) {
        setMsg("Message sent successfully!");
        setName("");
        setPhone("");
        setEmail("");
        setEnquiry("");
      } else {
        setMsg(data.message || "Server error. Please try again.");
      }
    } catch (err) {
      setMsg("Cannot reach server.");
    }
  };

  return (
    <>
      <Wrap>
        <Section>
          <Title>Contact Us</Title>

          <Label>Name:</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />

          <Label>Phone:</Label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />

          <Label>Email:</Label>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />

          <Label>Enquiry:</Label>
          <TextArea value={enquiry} onChange={(e) => setEnquiry(e.target.value)} />

          <Button onClick={handleSubmit}>Submit</Button>

          {msg && <Message error={msg.includes("error") || msg.includes("Cannot")}>{msg}</Message>}
        </Section>
      </Wrap>

      <Footer />
    </>
  );
}
