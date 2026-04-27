// Initialize votes
if (!localStorage.getItem("votes")) {
  localStorage.setItem("votes", JSON.stringify({ A: 0, B: 0, C: 0 }));
}

// LOGIN SYSTEM
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "admin" && pass === "1234") {
    localStorage.setItem("role", "admin");
    window.location.href = "admin.html";
  }
  else if (user !== "" && pass !== "") {
    localStorage.setItem("role", "user");
    localStorage.setItem("currentUser", user);
    window.location.href = "vote.html";
  }
}

// CHECK USER
function checkUser() {
  if (!localStorage.getItem("currentUser")) {
    window.location.href = "index.html";
  }
}

// VOTING FUNCTION
function vote(candidate) {
  let user = localStorage.getItem("currentUser");
  let votedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];

  if (votedUsers.includes(user)) {
    alert("You already voted!");
    return;
  }

  let votes = JSON.parse(localStorage.getItem("votes"));
  votes[candidate]++;

  localStorage.setItem("votes", JSON.stringify(votes));

  votedUsers.push(user);
  localStorage.setItem("votedUsers", JSON.stringify(votedUsers));

  alert("Vote submitted!");
}

// ADMIN GRAPH
function loadChart() {
  let votes = JSON.parse(localStorage.getItem("votes"));

  new Chart(document.getElementById("voteChart"), {
    type: "bar",
    data: {
      labels: ["A", "B", "C"],
      datasets: [{
        label: "Votes",
        data: [votes.A, votes.B, votes.C]
      }]
    }
  });
}

// RESET VOTES
function resetVotes() {
  localStorage.setItem("votes", JSON.stringify({ A: 0, B: 0, C: 0 }));
  alert("Reset done!");
  location.reload();
}