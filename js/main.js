// Key used to save the products in localStorage (JSON format)
const STORAGE_KEY = "surfShopProducts";

// Validation limits
const MIN_NAME_LENGTH = 3;
const MAX_NAME_LENGTH = 40;
const MAX_PRICE = 2000;
const MAX_STOCK = 500;

// Initial array of product objects
let products = [
    { name: "Bañador Técnico Pro", category: "Ropa", price: 45, stock: 12 },
    { name: "Neopreno Competición", category: "Neoprenos", price: 190, stock: 6 },
    { name: "Tabla Retro Fish", category: "Tablas", price: 420, stock: 3 },
    { name: "Tabla Shortboard Performance", category: "Tablas", price: 460, stock: 4 },
    { name: "Invento Pro Extrafuerte", category: "Accesorios", price: 25, stock: 20 },
    { name: "Quillas de Carbono", category: "Accesorios", price: 80, stock: 8 },
];

// Position of the product being edited (-1 = adding a new product)
let editIndex = -1;

/* =====================================
   HAMBURGER MENU
   ===================================== */

function listenOnMenuButton() {
    const menuToggle = document.getElementById("menu-toggle");
    menuToggle.addEventListener("click", toggleMenu);
}

function toggleMenu() {
    console.log("Se pulsó el botón del menú");
    const menuToggle = document.getElementById("menu-toggle");
    const navList = document.getElementById("nav-list");

    navList.classList.toggle("nav-open");

    if (navList.classList.contains("nav-open")) {
        menuToggle.setAttribute("aria-expanded", "true");
        return;
    }

    menuToggle.setAttribute("aria-expanded", "false");
}

function listenOnMenuLinks() {
    const menuLinks = document.querySelectorAll("#nav-list a");

    for (let i = 0; i < menuLinks.length; i++) {
        menuLinks[i].addEventListener("click", closeMenu);
    }
}

function closeMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navList = document.getElementById("nav-list");

    navList.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
}

/* =====================================
   JSON: LOAD AND SAVE
   ===================================== */

function loadProducts() {
    const savedProducts = localStorage.getItem(STORAGE_KEY);

    if (savedProducts) {
        products = JSON.parse(savedProducts);
        console.log("Productos cargados desde JSON");
    }
}

function saveProducts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    console.log("Productos guardados en JSON");
}

/* =====================================
   CRUD: READ
   ===================================== */

function showProducts() {
    const productTableBody = document.getElementById("product-table-body");
    const emptyMessage = document.getElementById("empty-message");
    const jsonOutput = document.getElementById("json-output");

    let allProducts = "";

    for (let i = 0; i < products.length; i++) {
        allProducts += `
            <tr>
                <td>${products[i].name}</td>
                <td>${products[i].category}</td>
                <td>${products[i].price.toFixed(2).replace(".", ",")}€</td>
                <td>${products[i].stock}</td>
                <td>
                    <div class="action-buttons">
                        <button type="button" class="edit-button" onclick="editProduct(${i})">Editar</button>
                        <button type="button" class="delete-button" onclick="deleteProduct(${i})">Eliminar</button>
                    </div>
                </td>
            </tr>
        `;
    }

    productTableBody.innerHTML = allProducts;

    if (products.length == 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    jsonOutput.textContent = JSON.stringify(products, null, 4);
}

/* =====================================
   FORM VALIDATION
   ===================================== */

function showError(fieldId, message) {
    const errorText = document.getElementById(`${fieldId}-error`);
    errorText.textContent = message;
}

function clearErrors() {
    showError("product-name", "");
    showError("product-category", "");
    showError("product-price", "");
    showError("product-stock", "");
}

function validateForm(name, category, price, stock) {
    let isValid = true;

    clearErrors();

    if (!name) {
        showError("product-name", "El nombre es obligatorio.");
        isValid = false;
    } else if (name.length < MIN_NAME_LENGTH || name.length > MAX_NAME_LENGTH) {
        showError("product-name", `El nombre debe tener entre ${MIN_NAME_LENGTH} y ${MAX_NAME_LENGTH} caracteres.`);
        isValid = false;
    }

    if (!category) {
        showError("product-category", "Elige una categoría.");
        isValid = false;
    }

    if (!price || isNaN(price) || Number(price) <= 0 || Number(price) > MAX_PRICE) {
        showError("product-price", `El precio debe ser mayor que 0 y como máximo ${MAX_PRICE}€.`);
        isValid = false;
    }

    if (stock === "" || !Number.isInteger(Number(stock)) || Number(stock) < 0 || Number(stock) > MAX_STOCK) {
        showError("product-stock", `El stock debe ser un número entero entre 0 y ${MAX_STOCK}.`);
        isValid = false;
    }

    return isValid;
}

/* =====================================
   CRUD: CREATE AND UPDATE
   ===================================== */

function listenOnProductFormSubmit() {
    const productForm = document.getElementById("product-form");
    productForm.addEventListener("submit", saveProduct);
}

function saveProduct(event) {
    event.preventDefault();
    const formMessage = document.getElementById("form-message");

    const name = event.target["product-name"].value.trim();
    const category = event.target["product-category"].value;
    const price = event.target["product-price"].value;
    const stock = event.target["product-stock"].value;

    if (!validateForm(name, category, price, stock)) {
        console.log("Faltan datos o no son correctos.");
        formMessage.textContent = "Revisa los campos marcados en rojo.";
        return;
    }

    const newProduct = {
        name: name, category: category, price: Number(price), stock: Number(stock)
    };

    if (editIndex == -1) {
        products.push(newProduct);
        console.log(`Se ha añadido el producto ${name}`);
        formMessage.textContent = "Producto añadido correctamente.";
    } else {
        products[editIndex] = newProduct;
        console.log(`Se ha modificado el producto ${name}`);
        formMessage.textContent = "Producto modificado correctamente.";
    }

    saveProducts();
    showProducts();
    resetForm();
}

function editProduct(id) {
    console.log(`Se pulsó el botón Editar del producto ${id}`);
    const productForm = document.getElementById("product-form");
    const formTitle = document.getElementById("form-title");
    const formMessage = document.getElementById("form-message");

    editIndex = id;

    productForm["product-name"].value = products[id].name;
    productForm["product-category"].value = products[id].category;
    productForm["product-price"].value = products[id].price;
    productForm["product-stock"].value = products[id].stock;

    formTitle.textContent = "Modificar producto";
    formMessage.textContent = "";
    clearErrors();
}

/* =====================================
   CRUD: DELETE
   ===================================== */

function deleteProduct(id) {
    console.log(`Se pulsó el botón Eliminar del producto ${id}`);
    const formMessage = document.getElementById("form-message");

    if (!confirm(`¿Seguro que quieres eliminar "${products[id].name}"?`)) return;

    products.splice(id, 1);

    resetForm();
    saveProducts();
    showProducts();

    formMessage.textContent = "Producto eliminado correctamente.";
}

/* =====================================
   CANCEL BUTTON
   ===================================== */

function listenOnCancelButton() {
    const cancelButton = document.getElementById("cancel-button");
    cancelButton.addEventListener("click", cancelEdit);
}

function cancelEdit() {
    console.log("Se pulsó el botón Cancelar");
    const formMessage = document.getElementById("form-message");

    resetForm();
    formMessage.textContent = "";
}

function resetForm() {
    const productForm = document.getElementById("product-form");
    const formTitle = document.getElementById("form-title");

    productForm.reset();
    editIndex = -1;
    formTitle.textContent = "Añadir producto";
    clearErrors();
}

/* =====================================
   START
   ===================================== */

loadProducts();
showProducts();
listenOnMenuButton();
listenOnMenuLinks();
listenOnProductFormSubmit();
listenOnCancelButton();
