
 const supabaseUrl = "https://wcymzxahjtrlhkkeqpzc.supabase.co";
  const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeW16eGFoanRybGhra2VxcHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MTMwNjUsImV4cCI6MjA2ODQ4OTA2NX0.TYs8UTlcTt6MtX9wdpm__mFc0C1HLNCBk8MehEwyP10";
  const client = supabase.createClient(supabaseUrl, supabaseKey);
  console.log(client);

// Sign Up
async function signUp() {
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const msg = document.getElementById("signupMsg");

  const { error } = await client.auth.signUp({ email, password });
  if (error) {
    msg.innerText = "❌ " + error.message;
  } else {
    msg.innerText = "✅ Check your email to confirm signup!";
  }
}

// Sign In
async function signIn() {
  const email = document.getElementById("signinEmail").value;
  const password = document.getElementById("signinPassword").value;
  const msg = document.getElementById("signinMsg");

  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) {
    msg.innerText = "❌ " + error.message;
  } else {
    msg.innerText = "✅ Login successful!";
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  }
}
