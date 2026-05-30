const table = document.getElementById("productsTable");
const form = document.getElementById("productForm");

const modal = document.getElementById("productModal");
const openModalBtn = document.getElementById("btnOpenModal");
const closeModalBtn = document.getElementById("closeModal");

const categorySelect = document.getElementById("category");
let currentProductId = null;

openModalBtn.addEventListener("click", () => {
    modal.classList.add("active");
});

closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

async function loadCategories() {
    try {
        const response = await fetch(
            `${API_URL}/category/getAllC`
        );
        const categories = await response.json();
        categorySelect.innerHTML = "";
        categories.forEach(category => {
            categorySelect.innerHTML += `
                <option value="${category._id}">
                    ${category.name}
                </option>
            `;
        });
    } catch (error) {
        console.error(error);
    }
}

async function loadProducts() {
    try {
        const response = await fetch(
            `${API_URL}/product/getAllP`
        );
        const data = await response.json();
        table.innerHTML = "";
        data.product.forEach(product => {
            table.innerHTML += `
                <tr>
                    <td>${product.name}</td>
                    <td>${product.brand}</td>
                    <td>${product.modelo}</td>
                    <td>${product.description}</td>
                    <td>${product.stock}</td>
                    <td>${product.location}</td>
                    <td>Q${product.price}</td>
                    <td>
                        <button
                            class="btn btn-warning"
                            onclick="openEditModal('${product._id}')"
                        >
                            Editar
                        </button>
                        <button
                            class="btn btn-danger"
                            onclick="deleteProduct('${product._id}')"
                        >
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error(error);
    }
}

form.addEventListener("submit", async (e) => {

    e.preventDefault();
    try {
        const product = {
            name: document.getElementById("name").value,
            brand: document.getElementById("brand").value,
            modelo: document.getElementById("modelo").value,
            description: document.getElementById("description").value,
            price: document.getElementById("price").value,
            stock: document.getElementById("stock").value,
            location: document.getElementById("location").value,
            category: document.getElementById("category").value
        };
        let url = `${API_URL}/product/addP`;
        let method = "POST";
        if(currentProductId){
            url =
                `${API_URL}/product/updateP/${currentProductId}`;
            method = "PUT";
        }
        const response = await fetch(
            url,
            {
                method,
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(product)
            }
        );
        const data = await response.json();
        alert(data.message);
        form.reset();
        currentProductId = null;
        document.getElementById("modalTitle")
        .textContent = "Nuevo Producto";
        modal.classList.remove("active");
        loadProducts();
    } catch (error) {
        console.error(error);
    }
});

async function deleteProduct(id) {
    const confirmDelete = confirm(
        "¿Desea eliminar este producto?"
    );
    if (!confirmDelete) return;
    try {
        await fetch(
            `${API_URL}/product/deleteP/${id}`,
            {
                method: "DELETE"
            }
        );
        loadProducts();
    } catch (error) {
        console.error(error);
    }
}

async function openEditModal(id) {

    try {
        const response = await fetch(
            `${API_URL}/product/getP/${id}`
        );
        const data = await response.json();
        const product = data.product;
        currentProductId = id;
        document.getElementById("modalTitle").textContent =
            "Editar Producto";
        document.getElementById("name").value =
            product.name;
        document.getElementById("brand").value =
            product.brand;
        document.getElementById("modelo").value =
            product.modelo;
        document.getElementById("description").value =
            product.description;
        document.getElementById("price").value =
            product.price;
        document.getElementById("stock").value =
            product.stock;
        document.getElementById("location").value =
            product.location;
        document.getElementById("category").value =
            product.category;
        modal.classList.add("active");
    } catch (error) {
        console.error(error);
    }
}

loadProducts();
loadCategories();