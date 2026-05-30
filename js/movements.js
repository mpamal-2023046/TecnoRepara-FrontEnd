const movementModal =
document.getElementById("movementModal");

const btnOpenMovementModal =
document.getElementById("btnOpenMovementModal");

const closeMovementModal =
document.getElementById("closeMovementModal");

const movementForm =
document.getElementById("movementForm");

const movementsTable =
document.getElementById("movementsTable");

const movementProduct =
document.getElementById("movementProduct");


btnOpenMovementModal.addEventListener(
    "click",
    ()=>{
        movementModal.classList.add("active");
    }
);

closeMovementModal.addEventListener(
    "click",
    ()=>{
        movementModal.classList.remove("active");
    }
);

async function loadProducts(){
    try{
        const response =
        await fetch(
            `${API_URL}/product/getAllP`
        );
        const data =
        await response.json();
        movementProduct.innerHTML = "";
        data.product.forEach(product=>{
            movementProduct.innerHTML += `
                <option value="${product._id}">
                    ${product.name}
                </option>
            `;
        });
    }catch(error){
        console.error(error);
    }
}

async function loadMovements(){
    try{
        const response =
        await fetch(
            `${API_URL}/movement/getAllM`
        );
        const movements =
        await response.json();
        movementsTable.innerHTML = "";
        movements.forEach(movement=>{
            movementsTable.innerHTML += `
                <tr>
                    <td>${movement.product?.name || 'Sin producto'}</td>
                    <td>${movement.type}</td>
                    <td>${movement.quantity}</td>
                    <td>${movement.description}</td>
                    <td>
                        ${new Date(
                            movement.createdAt
                        ).toLocaleDateString()}
                    </td>
                </tr>
            `;
        });
    }catch(error){
        console.error(error);
    }
}

movementForm.addEventListener(
    "submit",
    async(e)=>{
        e.preventDefault();
        try{
            const movement = {
                product:
                document.getElementById(
                    "movementProduct"
                ).value,
                type:
                document.getElementById(
                    "movementType"
                ).value,
                quantity:
                document.getElementById(
                    "movementQuantity"
                ).value,
                description:
                document.getElementById(
                    "movementDescription"
                ).value
            };
            const response =
            await fetch(
                `${API_URL}/movement/addM`,
                {
                    method:"POST",
                    headers:{
                        "Content-Type":
                        "application/json"
                    },
                    body:
                    JSON.stringify(movement)
                }
            );
            const data =
            await response.json();
            alert(data.message);
            movementForm.reset();
            movementModal.classList.remove(
                "active"
            );
            loadMovements();
        }catch(error){
            console.error(error);
        }
    }
);

loadProducts();
loadMovements();