const categoriesTable =
document.getElementById("categoriesTable");
const categoryModal =
document.getElementById("categoryModal");
const btnOpenCategoryModal =
document.getElementById("btnOpenCategoryModal");
const closeCategoryModal =
document.getElementById("closeCategoryModal");
const categoryForm =
document.getElementById("categoryForm");
let currentCategoryId = null;

btnOpenCategoryModal.addEventListener(
    "click",
    () => {
        categoryModal.classList.add("active");
    }
);
closeCategoryModal.addEventListener(
    "click",
    () => {
        categoryModal.classList.remove("active");
    }
);

async function loadCategories(){

    try{
        const response = await fetch(
            `${API_URL}/category/getAllC`
        );
        const categories =
            await response.json();
        categoriesTable.innerHTML = "";
        categories.forEach(category=>{
            categoriesTable.innerHTML += `
                <tr>
                    <td>${category.name}</td>
                    <td>${category.description}</td>
                    <td>
                        <button
                            class="btn btn-warning"
                            onclick="editCategory('${category._id}')">

                            Editar

                        </button>
                        <button
                            class="btn btn-danger"
                            onclick="deleteCategory('${category._id}')">

                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
        });
    }catch(error){
        console.error(error);
    }
}

categoryForm.addEventListener(
    "submit",
    async(e)=>{
        e.preventDefault();
        try{
            const category = {
                name:
                document.getElementById(
                    "categoryName"
                ).value,
                description:
                document.getElementById(
                    "categoryDescription"
                ).value
            };
            let url =
                `${API_URL}/category/addC`;
            let method = "POST";
            if(currentCategoryId){
                url =
                `${API_URL}/category/updateC/${currentCategoryId}`;
                method = "PUT";
            }
            const response =
            await fetch(
                url,
                {
                    method,
                    headers:{
                        "Content-Type":
                        "application/json"
                    },
                    body:
                    JSON.stringify(category)
                }
            );
            const data =
            await response.json();
            alert(
                data.message ||
                "Operación realizada"
            );
            categoryForm.reset();
            currentCategoryId = null;
            document.getElementById(
                "categoryModalTitle"
            ).textContent =
            "Nueva Categoría";
            categoryModal.classList.remove(
                "active"
            );
            loadCategories();
        }catch(error){
            console.error(error);
        }
    }
);

async function editCategory(id){

    try{
        const response =
        await fetch(
            `${API_URL}/category/getAllC`
        );
        const categories =
        await response.json();
        const category =
        categories.find(
            c => c._id === id
        );

        if(!category) return;

        currentCategoryId = id;
        document.getElementById(
            "categoryName"
        ).value =
        category.name;
        document.getElementById(
            "categoryDescription"
        ).value =
        category.description;
        document.getElementById(
            "categoryModalTitle"
        ).textContent =
        "Editar Categoría";
        categoryModal.classList.add(
            "active"
        );
    }catch(error){
        console.error(error);
    }
}

async function deleteCategory(id){

    const confirmDelete =
    confirm(
        "¿Eliminar categoría?"
    );

    if(!confirmDelete) return;

    try{
        await fetch(
            `${API_URL}/category/deleteC/${id}`,
            {
                method:"DELETE"
            }
        );
        loadCategories();
    }catch(error){
        console.error(error);
    }
}

loadCategories();