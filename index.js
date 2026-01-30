let bookedSeats = [];

window.addEventListener("DOMContentLoaded", () => {
  axios
    .get(
      "https://crudcrud.com/api/911db5a47b4a479eb42cd9323902f90a/movieBooking"
    )
    .then((response) => {
      for (let i = 0; i < response.data.length; i++) {
        bookedSeats.push(response.data[i].email);
        displayUserOnScreen(response.data[i]);
      }
      updateCount();
    })
    .catch((error) => console.log(error));
});

function handleFormSubmit(event) {
  event.preventDefault();

  const seatNo = event.target.email.value;

  // 🔴 ALREADY BOOKED CHECK
  if (bookedSeats.includes(seatNo)) {
    alert("ALREADY BOOKED");
    return;
  }

  const userDetails = {
    username: event.target.username.value,
    email: seatNo
  };

  axios
    .post(
      "https://crudcrud.com/api/911db5a47b4a479eb42cd9323902f90a/movieBooking",
      userDetails
    )
    .then((response) => {
      bookedSeats.push(seatNo);
      displayUserOnScreen(response.data);
      updateCount();
    })
    .catch((error) => console.log(error));

  event.target.reset();
}

function displayUserOnScreen(userDetails) {
  const userItem = document.createElement("li");
  userItem.className = "list-group-item";

  userItem.innerHTML = `
    <span>
      <strong>${userDetails.username}</strong>
      <span class="badge bg-secondary ms-2">${userDetails.email}</span>
    </span>
    <div class="action-btns">
      <button class="btn btn-sm edit-btn">Edit</button>
      <button class="btn btn-sm delete-btn">Delete</button>
    </div>
  `;

  const userList = document.querySelector("ul");
  userList.appendChild(userItem);

  userItem.querySelector(".delete-btn").addEventListener("click", () => {
    axios
      .delete(
        `https://crudcrud.com/api/911db5a47b4a479eb42cd9323902f90a/movieBooking/${userDetails._id}`
      )
      .then(() => {
        bookedSeats = bookedSeats.filter(
          (seat) => seat !== userDetails.email
        );
        userList.removeChild(userItem);
        updateCount();
      });
  });

  userItem.querySelector(".edit-btn").addEventListener("click", () => {
    axios
      .delete(
        `https://crudcrud.com/api/911db5a47b4a479eb42cd9323902f90a/movieBooking/${userDetails._id}`
      )
      .then(() => {
        bookedSeats = bookedSeats.filter(
          (seat) => seat !== userDetails.email
        );
        userList.removeChild(userItem);
        updateCount();
      });

    document.getElementById("username").value = userDetails.username;
    document.getElementById("email").value = userDetails.email;
  });
}

function updateCount() {
  document.getElementById("total").innerText =
    document.querySelectorAll("ul li").length;
}

function searchSlot() {
  const value = document.getElementById("search").value;
  const items = document.querySelectorAll("ul li");

  items.forEach((li) => {
    li.style.display = li.innerText.includes(value) ? "" : "none";
  });
}

// Do not touch code below
module.exports = handleFormSubmit;
