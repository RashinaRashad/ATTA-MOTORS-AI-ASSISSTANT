const message = "Hi, I am interested in buying a Toyota SUV. My email is testuser123@gmail.com";
const sessionId = "test-session-" + Date.now();

async function test() {
  console.log("Testing /api/chat end-to-end...");
  try {
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, sessionId })
    });
    const text = await res.text();
    console.log("Status:", res.status);
    console.log("Response Body:", text);
  } catch (e) {
    console.error("Fetch failed:", e);
  }
}

test();
