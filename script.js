// Select DOM elements
const totalPeopleElemt = document.querySelector('#totalPeople');
const peopleRenderElemt = document.querySelector('#peopleRender');
const searchInput = document.querySelector('#searchInput');
const searchBtn = document.querySelector('#searchBtn');

let allUsers = []; // store all users globally

// Fetch data from API
function fetchData() {
  fetch('https://dummyjson.com/users')
    .then(response => response.json())
    .then(data => {
      allUsers = data.users;   // keep all users in memory
      renderData(allUsers);    // render initially
    })
    .catch((err) => console.log("Error fetching data:", err));
}

// Render data into cards
function renderData(people) {
  totalPeopleElemt.textContent = people.length;

  peopleRenderElemt.innerHTML = people.map((u) => `
    <div class="col-md-6 col-lg-3 mt-4">
      <div class="card h-100" style="width: 18rem;">
        <img src="${u.image}" class="card-img-top" alt="User Image">
        <div class="card-body">
          <h5 class="card-title">${u.firstName} ${u.lastName}</h5>
          <p class="card-text"><strong>Email:</strong> ${u.email}</p>
          <p class="card-text"><strong>Phone:</strong> ${u.phone}</p>
          <span class="badge bg-success p-2">${u.company.title}</span>
          <span class="text-muted">${u.company.department}</span>
          <p class="card-text"><strong>City:</strong> ${u.address.city}</p>
        </div>
      </div>
    </div>
  `).join("");
}

// Search function
function searchUsers() {
  const query = searchInput.value.toLowerCase().trim();

  const filtered = allUsers.filter(u =>
    (`${u.firstName} ${u.lastName}`).toLowerCase().includes(query) ||
    u.email.toLowerCase().includes(query)
  );

  renderData(filtered);
}

// Event listeners
searchBtn.addEventListener('click', (e) => {
  e.preventDefault(); // prevent form submission reload
  searchUsers();
});

// Optional: search while typing
searchInput.addEventListener('keyup', searchUsers);

// Call fetchData on load
fetchData();
