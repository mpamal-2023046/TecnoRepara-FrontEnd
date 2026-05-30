async function loadDashboard() {
    
    try {
        const productsResponse = await fetch(
            `${API_URL}/product/getAllP`
        );
        const productsData =
            await productsResponse.json();
        const products =
            productsData.product || [];
        document.getElementById(
            "totalProducts"
        ).textContent =
            products.length;
        const lowStockProducts =
            products.filter(
                product => product.stock <= 5
            );
        document.getElementById(
            "lowStock"
        ).textContent =
            lowStockProducts.length;
        const categoriesResponse =
            await fetch(
                `${API_URL}/category/getAllC`
            );
        const categories =
            await categoriesResponse.json();
        document.getElementById(
            "totalCategories"
        ).textContent =
            categories.length;
        const movementsResponse =
            await fetch(
                `${API_URL}/movement/getAllM`
            );
        const movements =
            await movementsResponse.json();
        document.getElementById(
            "totalMovements"
        ).textContent =
            movements.length;
        renderLowStockTable(
            lowStockProducts
        );
    } catch (error) {
        console.error(
            "Error Dashboard:",
            error
        );
    }
}

function renderLowStockTable(products) {

    const container =
        document.getElementById(
            "lowStockContainer"
        );

    if (!container) return;
    if (products.length === 0) {
        container.innerHTML = `
            <p>
                No existen productos con stock bajo.
            </p>
        `;
        return;
    }
    let html = `
        <table>
            <thead>
                <tr>
                    <th>Producto</th>
                    <th>Stock</th>
                </tr>
            </thead>
            <tbody>
    `;
    products.forEach(product => {
        html += `
            <tr>
                <td>${product.name}</td>
                <td>${product.stock}</td>
            </tr>
        `;
    });
    html += `
            </tbody>

        </table>
    `;
    container.innerHTML = html;
}

loadDashboard();