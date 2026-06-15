const cl = console.log;

const comentForm = document.getElementById("comentForm");
const name = document.getElementById("name");
const email = document.getElementById("email");
const postId = document.getElementById("postId");
const body = document.getElementById("body");
const editBtn = document.getElementById("editBtn");
const updateBtn = document.getElementById("updateBtn");
const userContainer = document.getElementById("userContainer");

const spinner = document.getElementById("spinner");

let userArr = [];

let baseURl = "https://jsonplaceholder.typicode.com";

function fetchUser() {
  let xhr = new XMLHttpRequest();
  let postURL = `${baseURl}/comments`;
  xhr.open("GET", postURL);
  xhr.send();
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      userArr = JSON.parse(xhr.response);
      cl(userArr);
      creatCard(userArr);
    }
  };
}

fetchUser();

function creatCard(eve) {
  let result = "";
  eve.forEach((element) => {
    result += `
    <div class="col-md-4 mt-4" id="${element.id}">
    <div class="card h-100 ">
      <div class="card-header bg-info">
      <div><strong>${element.name}</strong></div>
      </div>
      <div class="card-body">
        <p>Email: ${element.email}</p>
        <div>${element.body}</div>
        <div><strong>${element.postId}</strong></div>
      </div>
      <div class="card-footer d-flex justify-content-between">
              <button class="btn btn-light border-primary" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square text-primary bg-light"></i></button>

              <button class="btn btn-light border-danger"  onclick="onRemove(this)"><i class="fa-solid bg-light text-danger fa-trash"></i></button>
            </div>
    </div>
  </div>
    `;
  });
  userContainer.innerHTML = result;
}

function onSubmitHandalar(ele) {
  ele.preventDefault();
  spinner.classList.remove("d-none");

  let newObj = {
    name: name.value,
    email: email.value,
    body: body.value,
    postId: postId.value,
  };

  let xhr = new XMLHttpRequest();
  let postURL = `${baseURl}/comments`;
  xhr.open("POST", postURL);
  xhr.send(JSON.stringify(newObj));
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let response = JSON.parse(xhr.response);
      let div = document.createElement("div");
      div.className = "col-md-4 mt-4";
      div.id = response.id;

      div.innerHTML = `
      
      <div class="card h-100 ">
      <div class="card-header bg-info">
      <div><strong>${newObj.name}</strong></div>
      </div>
      <div class="card-body">
        <p>Email: ${newObj.email}</p>
        <div>${newObj.body}</div>
        <div><strong>${newObj.postId}</strong></div>
      </div>
      <div class="card-footer d-flex justify-content-between">
              <button class="btn btn-light border-primary" onclick="onEdit(this)"><i class="fa-solid fa-pen-to-square text-primary bg-light"></i></button>

              <button class="btn btn-light border-danger"  onclick="onRemove(this)"><i class="fa-solid bg-light text-danger fa-trash"></i></button>
            </div>
    </div>
      `;
      userContainer.prepend(div);
    }
    swal.fire({
      title: "New Comment Add Succssefully",
      icon: "success",
      timer: 2000,
    });
    spinner.classList.add("d-none");
  };
}

function onEdit(ele) {
  spinner.classList.remove("d-none");

  let editId = ele.closest(".col-md-4").id;
  localStorage.setItem("editId", editId);
  let editUrl = `${baseURl}/comments/${editId}`;
  let xhr = new XMLHttpRequest();
  xhr.open("GET", editUrl);
  xhr.send(null);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let editObj = JSON.parse(xhr.response);

      name.value = editObj.name;
      email.value = editObj.email;
      body.value = editObj.body;
      postId.value = editObj.postId;

      editBtn.classList.add("d-none");
      updateBtn.classList.remove("d-none");
    }
    spinner.classList.add("d-none");
  };
}

function onUpdate(ele) {
  spinner.classList.remove("d-none");

  let updateId = localStorage.getItem("editId");
  let updateUrl = `${baseURl}/comments/${updateId}`;
  let updateObj = {
    name: name.value,
    email: email.value,
    body: body.value,
    postId: postId.value,
  };

  let xhr = new XMLHttpRequest();
  xhr.open("PATCH", updateUrl);
  xhr.send(JSON.stringify(updateObj));
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status <= 299) {
      let response = JSON.parse(xhr.response);
      let div = document.getElementById(updateId);
      let strong = div.querySelector(".card-header strong");
      let p = div.querySelector(".card-body p");
      let bodyele = div.querySelector(".card-body div");
      let strong1 = div.querySelector(".card-body strong");

      strong.innerText = updateObj.name;
      p.innerText = updateObj.email;
      bodyele.innerText = updateObj.body;
      strong1.innerText = updateObj.postId;

      editBtn.classList.remove("d-none");
      updateBtn.classList.add("d-none");
      spinner.classList.add("d-none");
    }
    comentForm.reset();
    swal.fire({
      title: "Comment Update Succssefully",
      icon: "success",
      timer: 2000,
    });
  };
}

function onRemove(ele) {
  spinner.classList.remove("d-none");

  let removeId = localStorage.getItem("removeId");
  Swal.fire({
    title: "Are you sure?",
    text: "You want to delete it!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      let xhr = new XMLHttpRequest();
      let deleteUrl = `${baseURl}/comments/${removeId}`;
      xhr.open("DELETE", deleteUrl);
      xhr.send(null);
      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
          ele.closest(".col-md-4").remove();
          spinner.classList.add("d-none");
        }
      };
    }
  });
}
comentForm.addEventListener("submit", onSubmitHandalar);
updateBtn.addEventListener("click", onUpdate);
