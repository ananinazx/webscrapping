const container = document.getElementById("users-container");

async function loadUsers() {
  try {
    const res = await fetch("https://api.escuelajs.co/api/v1/users");
;
    const users = await res.json();

    users.forEach(user => {
      const card = document.createElement("div");
      card.classList.add("user-card");

      card.innerHTML = `
        <img src="${user.avatar}" alt="${user.name}">
        <h3>${user.name}</h3>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Erro ao carregar usuários:", error);
  }
}

loadUsers();

