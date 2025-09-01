function showDetails(project) {

  const detailsBox = document.getElementById("details-box");

  const detailsContent = document.getElementById("details-content");

  if (project === 1) {

    detailsContent.innerHTML = `

      <h2>🎵 Music Player</h2>

      <p>This project is a simple music player built with JavaScript.

      Features: Play, Pause, Next, Previous songs.</p>

    `;

  } else if (project === 2) {

    detailsContent.innerHTML = `

      <h2>📝 To-Do App</h2>

      <p>This project is a to-do list app where users can add and delete tasks.

      It uses local storage to save data.</p>

    `;

  }

  detailsBox.classList.remove("hidden");

}

function closeDetails() {

  document.getElementById("details-box").classList.add("hidden");

}