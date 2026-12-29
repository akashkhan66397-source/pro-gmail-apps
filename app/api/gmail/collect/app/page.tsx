"use client";

import { useState } from "react";

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] =
    useState(false);

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(
        "/api/gmail/collect",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            fullName,
          }),
        }
      );

      const data =
        await res.json();

      if (res.ok) {
        setMessage(
          "জিমেইলটি সফলভাবে সংগ্রহ করা হয়েছে।"
        );
        setEmail("");
        setFullName("");
      } else {
        setMessage(
          data.error ||
            "সমস্যা হয়েছে, আবার চেষ্টা করুন।"
        );
      }
    } catch (err) {
      setMessage(
        "সারভারে সংযোগ করা যায়নি।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
      }}
    >
      <h1>জিমেইল সংগ্রহ করুন</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <input
          type="text"
          placeholder="পুরো নাম (ঐচ্ছিক)"
          value={fullName}
          onChange={(e) =>
            setFullName(e.target.value)
          }
          style={{ padding: "8px" }}
        />
        <input
          type="email"
          placeholder="আপনার জিমেইল লিখুন"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
          style={{ padding: "8px" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: "10px" }}
        >
          {loading
            ? "জমা হচ্ছে..."
            : "জমা দিন"}
        </button>
      </form>
      {message && (
        <p style={{ marginTop: "15px" }}>
          {message}
        </p>
      )}
    </main>
  );
}
