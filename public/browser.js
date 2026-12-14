console.log("frontend ishga tushdi");

function itemTemplate(item) {
  return `<li
            class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">
            <span class="item-text">${item.reja}</span>
            <div>
              <button data-id="${item._id}" class="edit-me btn btn-secondary btn-sm mr-1">
                O'zgartirish
              </button>
              <button data-id="${item._id}" class="delete-me btn btn-danger btn-sm">O'chirish</button>
            </div>
          </li>`;
}
let createField = document.getElementById("create-field");

document.getElementById("create-form").addEventListener("submit", (e) => {
  e.preventDefault();
  axios
    .post("/create-item", { reja: createField.value })
    .then((response) => {
      document
        .getElementById("item-list")
        .insertAdjacentHTML("beforeend", itemTemplate(response.data));
      createField.value = "";
      createField.focus();
    })
    .catch((err) => {
      console.log(`Iltimos qaytadan harakat qiling!`);
    });
});

document.addEventListener("click", (e) => {
  //  delete oper
  if (e.target.classList.contains("delete-me")) {
    if (confirm("Aniq o'chirmoqchimisiz?")) {
      axios
        .post("/delete-item", { id: e.target.getAttribute("data-id") })
        .then((res) => {
          console.log(res.data);
          e.target.parentElement.parentElement.remove();
        })
        .catch((err) => {
          console.log(`Iltimos qaytadan harakat qiling!`);
        });
    }
  }

  //  edit oper
  if (e.target.classList.contains("edit-me")) {
    let userInput = prompt(
      "O'zgartirish kiriting",
      e.target.parentElement.parentElement.querySelector(".item-text")
        .innerHTML,
    );

    if (userInput) {
      axios
        .post("/edit-item", {
          id: e.target.getAttribute("data-id"),
          new_input: userInput,
        })
        .then((res) => {
          console.log(res.data);
          e.target.parentElement.parentElement.querySelector(
            ".item-text",
          ).innerHTML = userInput;
        })
        .catch((err) => {
          console.log("ERROR: ", err);
        });
    }
  }
});

//   Delete all
document.getElementById("clean-all").addEventListener("click", () => {
  axios
    .post("/delete-all", { delete_all: true })
    .then(() => {
      sessionStorage.setItem("reja:all-deleted", "yes");
      document.location.reload();
    })
    .catch((err) => {
      console.log("ERROR: ", err);
    });
});

//
//
//

(() => {
  const list = document.getElementById("item-list");
  if (!list) return;

  const toast = document.createElement("div");
  toast.className = "reja-toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);

  let hideTimer;

  function showToast(message, type) {
    clearTimeout(hideTimer);

    toast.classList.remove("is-visible");
    toast.classList.toggle("is-delete", type === "delete");
    toast.textContent = message;

    // Ketma-ket amal bajarilsa, vaqt chizig‘ini qayta boshlaydi.
    void toast.offsetWidth;
    toast.classList.add("is-visible");

    hideTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  function isTaskRow(node) {
    return node instanceof Element && node.matches("li.list-group-item");
  }

  const observer = new MutationObserver((changes) => {
    for (const change of changes) {
      if (Array.from(change.addedNodes).some(isTaskRow)) {
        showToast("Reja qo‘shildi!", "add");
      }

      if (Array.from(change.removedNodes).some(isTaskRow)) {
        showToast("Reja o‘chirildi!", "delete");
      }
    }
  });

  observer.observe(list, { childList: true });

  // Barcha rejalar o‘chirilgach, xabarni yangi sahifada bir marta ko‘rsatadi.
  if (sessionStorage.getItem("reja:all-deleted") === "yes") {
    sessionStorage.removeItem("reja:all-deleted");
    showToast("Barcha rejalar o‘chirildi!", "delete");
  }
})();
