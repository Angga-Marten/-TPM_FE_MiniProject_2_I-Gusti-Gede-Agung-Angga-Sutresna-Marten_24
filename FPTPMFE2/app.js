let products = JSON.parse(localStorage.getItem("products")) || [
  {
    id: Date.now(),
    name: "Sneakers White",
    category: "Shoes",
    price: 299000,
    desc: "Comfort lifestyle shoes",
    image: "aset/",
  },
];

function saveLocal() {
  localStorage.setItem("products", JSON.stringify(products));
}

function renderProducts() {
  let container = document.getElementById("productList");
  if (!container) return;

  container.innerHTML = "";
  products.forEach((p) => {
    container.innerHTML += `
      <div class="product-card">
        <div class="product-header">
         <img src="${p.image}" class="product-foto">
        <h3>${p.name}</h3>
        </div>
       <div class="product-detail">
        <p>${p.category}</p>
        <p>Rp ${p.price}</p>
        <p>${p.desc}</p>
        </div>
        <hr>
        <div class="card-actions">
          <button class="btn-edit" onclick="goEdit(${p.id})">
            <img src="aset/btn-edit.png" alt="Account" class="account-picture" />
          </button>
          <button class="btn-delete" onclick="deleteProduct(${p.id})">
          <img src="aset/btn-delete.png" alt="Account" class="account-picture" />
          </button>
        </div>
      </div>`;
  });
}

renderProducts();

function addProduct() {
  let name = document.getElementById("name").value.trim();
  let category = document.getElementById("category").value.trim();
  let price = document.getElementById("price").value.trim();
  let desc = document.getElementById("desc").value.trim();
  let fileInput = document.getElementById("image");
  let file = fileInput.files[0];

  // Cegah produk kosong
  if (!name || !category || !price || !desc) {
    alert("Semua field harus diisi.");
    return;
  }

  // Jika user tidak memilih gambar
  if (!file) {
    alert("Pilih gambar terlebih dahulu.");
    return;
  }

  // Konversi file ke base64
  let reader = new FileReader();
  reader.onload = function () {
    let p = {
      id: Date.now(),
      name,
      category,
      price,
      desc,
      image: reader.result, // hasil base64
    };

    products.push(p);
    saveLocal();
    location.href = "index.html";
  };

  reader.readAsDataURL(file);
}

function goEdit(id) {
  localStorage.setItem("editId", id);
  location.href = "edit.html";
}

function updateProduct() {
  let id = Number(localStorage.getItem("editId"));
  let p = products.find((x) => x.id === id);

  let name = document.getElementById("editName").value;
  let category = document.getElementById("editCategory").value;
  let price = document.getElementById("editPrice").value;
  let desc = document.getElementById("editDesc").value;

  let fileInput = document.getElementById("editImage");
  let file = fileInput.files[0];

  // Jika user TIDAK upload gambar baru → pakai gambar lama
  if (!file) {
    p.name = name;
    p.category = category;
    p.price = price;
    p.desc = desc;
    p.image = p.image; // tidak berubah

    saveLocal();
    location.href = "index.html";
    return;
  }

  // Jika user upload gambar baru → convert ke base64
  let reader = new FileReader();
  reader.onload = function () {
    p.name = name;
    p.category = category;
    p.price = price;
    p.desc = desc;
    p.image = reader.result; // base64 baru

    saveLocal();
    location.href = "index.html";
  };

  reader.readAsDataURL(file);
}

function deleteProduct(id) {
  products = products.filter((p) => p.id !== id);
  saveLocal();
  renderProducts();
}

// Auto fill form on edit page
if (location.pathname.includes("edit.html")) {
  let id = Number(localStorage.getItem("editId"));
  let p = products.find((x) => x.id === id);

  document.getElementById("editId").value = p.id;
  document.getElementById("editName").value = p.name;
  document.getElementById("editCategory").value = p.category;
  document.getElementById("editPrice").value = p.price;
  document.getElementById("editDesc").value = p.desc;

  document.getElementById("previewImg").src = p.image; // ⬅ AMAN
}
