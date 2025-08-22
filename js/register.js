
// const supabaseUrl = "https://wcymzxahjtrlhkkeqpzc.supabase.co";
//     const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeW16eGFoanRybGhra2VxcHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MTMwNjUsImV4cCI6MjA2ODQ4OTA2NX0.TYs8UTlcTt6MtX9wdpm__mFc0C1HLNCBk8MehEwyP10";
//     const client = supabase.createClient(supabaseUrl, supabaseKey);
//     console.log(client);
    

//     // ✅ Form Submit Event
//     document.getElementById("studentForm").addEventListener("submit", async (e) => {
//       e.preventDefault();

//       const name = document.getElementById("name").value.trim();
//       const fatherName = document.getElementById("fatherName").value.trim();
//       const cnic = document.getElementById("cnic").value.trim();
//       const dob = document.getElementById("dob").value;
//       const gender = document.querySelector("input[name='gender']:checked").value;
//       const address = document.getElementById("address").value.trim();
//       const branch = document.getElementById("branch").value;
//       const mobile = document.getElementById("mobile").value.trim();
//       const email = document.getElementById("email").value.trim();

//       const photoInput = document.getElementById("photo");
//       const file = photoInput.files[0];

//       if (!file) {
//         alert("Please upload a photo!");
//         return;
//       }

//       try {
//         // ✅ Step 1: Upload photo to Supabase Storage
//         const fileName = `${Date.now()}_${file.name}`;
//         const { data: uploadData, error: uploadError } = await client
//           .storage
//           .from("studentpicture")   // storage bucket name
//           .upload(fileName, file);

//         if (uploadError) throw uploadError;

//         // ✅ Step 2: Get Public URL of uploaded file
//         const { data: publicUrlData } = client
//           .storage
//           .from("student-photo")
//           .getPublicUrl(fileName);

//         const photo_url = publicUrlData.publicUrl;

//         // ✅ Step 3: Insert record into Supabase "students" table
//         const { data, error } = await client
//           .from("student-data")
//           .insert([{
//             name: name,
//             fatherName: fatherName,
//             cnic: cnic,
//             dob: dob,
//             gender: gender,
//             address: address,
//             branch: branch,
//             mobile: mobile,
//             email: email,
//             photo: photo_url
//           }]);

//         if (error) throw error;

//         alert("🎉 Student Registered Successfully!");
//         document.getElementById("studentForm").reset();

//       } catch (err) {
//         console.error("Error:", err);
//         alert("❌ Error: " + err.message);
//       }
//     });
  

const supabaseUrl = "https://wcymzxahjtrlhkkeqpzc.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndjeW16eGFoanRybGhra2VxcHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MTMwNjUsImV4cCI6MjA2ODQ4OTA2NX0.TYs8UTlcTt6MtX9wdpm__mFc0C1HLNCBk8MehEwyP10";
const client = supabase.createClient(supabaseUrl, supabaseKey);

// ✅ Form Submit Event
document.getElementById("studentForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const fatherName = document.getElementById("fatherName").value.trim();
  const cnic = document.getElementById("cnic").value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.querySelector("input[name='gender']:checked").value;
  const address = document.getElementById("address").value.trim();
  const branch = document.getElementById("branch").value;
  const mobile = document.getElementById("mobile").value.trim();
  const email = document.getElementById("email").value.trim();

  const photoInput = document.getElementById("photo");
  const file = photoInput.files[0];

  if (!file) {
    alert("Please upload a photo!");
    return;
  }

  try {
    // ✅ Step 1: Upload photo to Supabase Storage
    const fileName = `${Date.now()}_${file.name}`;
    const { data: uploadData, error: uploadError } = await client
      .storage
      .from("studentpicture")   // ✅ correct bucket name
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    // ✅ Step 2: Get Public URL of uploaded file
    const { data: publicUrlData } = client
      .storage
      .from("studentpicture")   // ✅ same bucket here
      .getPublicUrl(fileName);

    const photo_url = publicUrlData.publicUrl;

    // ✅ Step 3: Insert record into Supabase "student-data" table
    const { data, error } = await client
      .from("student-data")
      .insert([{
        name: name,
        fatherName: fatherName,
        cnic: cnic,
        dob: dob,
        gender: gender,
        address: address,
        branch: branch,
        mobile: mobile,
        email: email,
        photo: photo_url
      }]);

    if (error) throw error;

    // ✅ Step 4: Save in Local Storage
    const studentData = {
      name,
      fatherName,
      cnic,
      dob,
      gender,
      address,
      branch,
      mobile,
      email,
      photo: photo_url
    };
    localStorage.setItem("studentData", JSON.stringify(studentData));

    alert("🎉 Student Registered Successfully!");

    // ✅ Step 5: Redirect to verify.html
    window.location.href = "verify.html";

  } catch (err) {
    console.error("Error:", err);
    alert("❌ Error: " + err.message);
  }
});

// ✅ On page load (refresh ke baad bhi data rahega)
window.addEventListener("load", () => {
  const savedData = localStorage.getItem("studentData");
  if (savedData) {
    console.log("📦 Local Storage Data:", JSON.parse(savedData));
  }
});
