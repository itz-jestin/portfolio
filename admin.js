const backendURL = "https://portfolio-backend-rh1d.onrender.com/";

// LOGIN
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${backendURL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    alert("Login successful");
  } else {
    alert("Login failed");
  }
});


// ADD PROJECT
document.getElementById("projectForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first");
    return;
  }

  const projectData = {
    title: document.getElementById("title").value,
    tech: document.getElementById("tech").value,
    description: document.getElementById("description").value,
    github: document.getElementById("github").value,
    live: document.getElementById("live").value
  };

  const res = await fetch(`${backendURL}/api/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": token
    },
    body: JSON.stringify(projectData)
  });

  if (res.ok) {
    alert("Project added successfully");
  } else {
    alert("Failed to add project");
  }
});
