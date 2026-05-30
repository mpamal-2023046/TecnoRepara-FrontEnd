const alertsContainer =
document.getElementById(
    "alertsContainer"
);

async function loadAlerts(){
    try{
        const response =
        await fetch(
            `${API_URL}/product/getAllP`
        );
        const data =
        await response.json();
        const products =
        data.product || [];
        const outStock =
        products.filter(
            p => p.stock === 0
        );
        const lowStock =
        products.filter(
            p => p.stock > 0 &&
            p.stock <= 5
        );
        let html = "";
        html += `
            <div class="dashboard-content">

                <h2>
                    🔴 Productos Agotados
                </h2>
        `;
        if(outStock.length === 0){

            html += `
                <p>
                    No existen productos agotados.
                </p>
            `;
        }else{
            html += `
                <table>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            outStock.forEach(product=>{
                html += `
                    <tr>
                        <td>
                            ${product.name}
                        </td>
                        <td>
                            ${product.stock}
                        </td>
                    </tr>
                `;
            });
            html += `
                    </tbody>

                </table>
            `;
        }

        html += `</div>`;

        html += `
            <div class="dashboard-content">

                <h2>
                    🟠 Stock Crítico
                </h2>
        `;
        if(lowStock.length === 0){
            html += `
                <p>
                    No existen alertas.
                </p>
            `;
        }else{
            html += `
                <table>
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            lowStock.forEach(product=>{
                html += `
                    <tr>
                        <td>
                            ${product.name}
                        </td>
                        <td>
                            ${product.stock}
                        </td>
                    </tr>
                `;
            });
            html += `
                    </tbody>

                </table>
            `;
        }
        html += `</div>`;
        alertsContainer.innerHTML =
        html;
    }catch(error){
        console.error(error);
    }
}
loadAlerts();