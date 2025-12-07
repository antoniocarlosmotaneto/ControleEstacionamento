document.getElementById("parkForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const plate = document.getElementById("plate").value;
  const model = document.getElementById("model").value;
  const name = document.getElementById("fullName").value;

  const item = document.createElement("div");
  item.classList.add("park-item");
  item.textContent = `${name} - ${plate} - ${model}`;

  document.getElementById("parkList").appendChild(item);

  e.target.reset();
});
