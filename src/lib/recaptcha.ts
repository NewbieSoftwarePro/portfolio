export async function verifyRecaptcha(token: string): Promise<boolean> {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    if (!secretKey) {
      console.error("RECAPTCHA_SECRET_KEY is not set");
      return false;
    }
  
    const response = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `secret=${secretKey}&response=${token}`,
      }
    );
  
    const data = await response.json();
  
    // v3 returns a score 0.0 (bot) - 1.0 (human) instead of a simple pass/fail.
    // 0.5 is Google's own recommended default threshold.
    return data.success === true && data.score >= 0.5;
  }