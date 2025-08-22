// // document.addEventListener('DOMContentLoaded', function() {
// //     const studentData = JSON.parse(localStorage.getItem('studentData'));
// //     const studentId = Math.floor(100000 + Math.random() * 900000); // 6-digit ID
    
// //     // Display student info
// //     document.getElementById('studentName').textContent = studentData.name;
// //     document.getElementById('studentId').textContent = studentId;
    
// //     // Generate QR Code
// //     new QRCode(document.getElementById('qrCode'), {
// //         text: `STUDENT-ID:${studentId}|NAME:${studentData.name}|BRANCH:${studentData.branch}`,
// //         width: 150,
// //         height: 150
// //     });
    
// //     // Save ID to storage
// //     localStorage.setItem('studentId', studentId);
    
// //     // Handle card generation
// //     document.getElementById('generateCardBtn').addEventListener('click', function() {
// //         window.location.href = 'student-card.html';
// //     });
// // });


// const supabaseUrl = "https://wcymzxahjtrlhkkeqpzc.supabase.co";
// const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeW16eGFoanRybGhra2VxcHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MTMwNjUsImV4cCI6MjA2ODQ4OTA2NX0.TYs8UTlcTt6MtX9wdpm__mFc0C1HLNCBk8MehEwyP10";
// const client = supabase.createClient(supabaseUrl, supabaseKey);

// // Load user info
// async function loadUser() {
//   const { data: { user } } = await client.auth.getUser();
  
//   if (!user) {
//     alert("❌ You must log in first.");
//     window.location.href = "verify.html";
//     return;
//   }

//   document.getElementById("studentName").textContent = user.email.split("@")[0];
//   document.getElementById("studentId").textContent = user.id;

//   // Generate QR for ID
//   new QRCode(document.getElementById("qrCode"), {
//     text: user.id,
//     width: 128,
//     height: 128
//   });

//   // Store for card use
//   localStorage.setItem("studentEmail", user.email);
//   localStorage.setItem("studentId", user.id);
// }
// loadUser();

// // Generate Student Card
// document.getElementById("generateCardBtn").addEventListener("click", () => {
//   const studentCard = document.getElementById("studentCard");
//   const email = localStorage.getItem("studentEmail");
//   const studentId = localStorage.getItem("studentId");
//   const name = email.split("@")[0];

//   document.getElementById("cardName").textContent = name;
//   document.getElementById("cardEmail").textContent = email;
//   document.getElementById("cardId").textContent = studentId;

//   // Generate QR for Card
//   document.getElementById("cardQr").innerHTML = "";
//   new QRCode(document.getElementById("cardQr"), {
//     text: `${name} - ${studentId}`,
//     width: 128,
//     height: 128
//   });

//   studentCard.style.display = "block";
// });

// // Logout
// document.getElementById("logoutBtn").addEventListener("click", async () => {
//   await client.auth.signOut();
//   window.location.href = "verify.html";
// });

//  const supabaseUrl = "https://wcymzxahjtrlhkkeqpzc.supabase.co";
//  const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeW16eGFoanRybGhra2VxcHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MTMwNjUsImV4cCI6MjA2ODQ4OTA2NX0.TYs8UTlcTt6MtX9wdpm__mFc0C1HLNCBk8MehEwyP10";
//  const client = supabase.createClient(supabaseUrl, supabaseKey);

// // Load user
// async function loadUser() {
//   const { data: { user } } = await client.auth.getUser();
  
//   if (!user) {
//     alert("❌ You must log in first.");
//     window.location.href = "verify.html";
//     return;
//   }

//   document.getElementById("studentName").textContent = user.email.split("@")[0];
//   document.getElementById("studentId").textContent = user.id;

//   new QRCode(document.getElementById("qrCode"), {
//     text: user.id,
//     width: 128,
//     height: 128
//   });

//   // Save in localStorage
//   localStorage.setItem("studentEmail", user.email);
//   localStorage.setItem("studentId", user.id);
// }
// loadUser();

// // Generate Student Card
// document.getElementById("generateCardBtn").addEventListener("click", async () => {
//   const studentCard = document.getElementById("studentCard");
//   const email = localStorage.getItem("studentEmail");
//   const studentId = localStorage.getItem("studentId");
//   const name = email.split("@")[0];

//   // Fetch student data (assuming table `students`)
//   const { data, error } = await client
//     .from("student-data")
//     .select("name, course, image")
//     .eq("email", email)
//     .single();

//   if (error) {
//     console.error(error);
//     alert("⚠️ Error loading student info.");
//     return;
//   }

//   // Show info
//   document.getElementById("cardName").textContent = data.name || name;
//   document.getElementById("cardEmail").textContent = email;
//   document.getElementById("cardCourse").textContent = data.course || "N/A";
//   document.getElementById("cardId").textContent = studentId;

//   // Student Picture from Supabase Storage
//   if (data.image) {
//     const { data: publicUrlData } = client.storage
//       .from("studentpicture")
//       .getPublicUrl(data.image);
//     document.getElementById("cardPhoto").src = publicUrlData.publicUrl;
//   }

//   // Generate QR
//   document.getElementById("cardQr").innerHTML = "";
//   new QRCode(document.getElementById("cardQr"), {
//     text: `${name} - ${studentId} - ${data.course}`,
//     width: 128,
//     height: 128
//   });

//   studentCard.style.display = "block";
// });

// // Logout
// document.getElementById("logoutBtn").addEventListener("click", async () => {
//   await client.auth.signOut();
//   window.location.href = "verify.html";
// });

 const supabaseUrl = "https://wcymzxahjtrlhkkeqpzc.supabase.co";
 const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeW16eGFoanRybGhra2VxcHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MTMwNjUsImV4cCI6MjA2ODQ4OTA2NX0.TYs8UTlcTt6MtX9wdpm__mFc0C1HLNCBk8MehEwyP10";
  const client = supabase.createClient(supabaseUrl, supabaseKey);
  console.log(client);
  

let currentUser = null;

// 🔹 Logged-in user load
async function loadUser() {
  const { data: { user } } = await client.auth.getUser();
  if (!user) {
    alert("❌ Please login first.");
    window.location.href = "verify.html";
    return;
  }
  currentUser = user;

  document.getElementById("studentName").textContent = user.email.split("@")[0];
  document.getElementById("studentId").textContent = user.id;

  // QR Code for Student ID
  new QRCode(document.getElementById("qrCode"), {
    text: user.id,
    width: 128,
    height: 128
  });
}
loadUser();

// 🎴 Student Card Generate Button
document.getElementById("generateCardBtn").addEventListener("click", async () => {
  if (!currentUser) return;

  // student-data table se student fetch karna
  const { data, error } = await client
    .from("student-data")
    .select("id, name, email, course, photo")
    .eq("email", currentUser.email)
    .single();

  if (error || !data) {
    alert("❌ Student record not found in Supabase student-data table");
    console.error(error);
    return;
  }

  // Storage bucket studentpicture se photo nikalna
  let studentPhotoUrl = "images/default-photo.png"; // fallback image
  if (data.photo) {
    const { data: img } = client
      .storage
      .from("studentpicture")
      .getPublicUrl(data.photo);
    studentPhotoUrl = img.publicUrl;
  }

  // Card fill karna
  document.getElementById("cardName").textContent = data.name;
  document.getElementById("cardEmail").textContent = data.email;
  document.getElementById("cardCourse").textContent = data.course;
  document.getElementById("cardId").textContent = data.id;
  document.getElementById("cardPhoto").src = studentPhotoUrl;

  // QR Code (student info)
  document.getElementById("cardQr").innerHTML = "";
  new QRCode(document.getElementById("cardQr"), {
    text: `${data.name} | ${data.id} | ${data.course}`,
    width: 128,
    height: 128
  });

  // Show card
  document.getElementById("studentCard").style.display = "block";
});

// 🔐 Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {
  await client.auth.signOut();
  window.location.href = "verify.html";
});
