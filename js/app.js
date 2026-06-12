const productForm = document.querySelector("#productForm");
const productList = document.querySelector("#productList");
const searchInput = document.querySelector("#searchInput");
const productCount = document.querySelector("#productCount");
const stockValue = document.querySelector("#stockValue");
const outOfStockCount = document.querySelector("#outOfStockCount");
const formMessage = document.querySelector("#formMessage");

const savedProducts = JSON.parse(localStorage.getItem("products"));

let products = savedProducts ?? [];

/**
 * Enregistre la liste des produits dans le localStorage.
 */
const saveProducts = () => {
    localStorage.setItem("products", JSON.stringify(products));
};

/**
 * Calcule et affiche les statistiques du stock.
 */
const updateDashboard = () => {
    const totalValue = products.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    );

    const unavailableProducts = products.filter(
        product => product.quantity === 0
    );

    productCount.textContent = products.length;

    stockValue.textContent = `${totalValue.toLocaleString("fr-FR")} FCFA`;

    outOfStockCount.textContent = unavailableProducts.length;
};

/**
 * Affiche les produits dans l'interface.
 */
const displayProducts = (productsToDisplay = products) => {
    if (productsToDisplay.length === 0) {
        productList.innerHTML = "<p>Aucun produit trouvé.</p>";
        updateDashboard();
        return;
    }

    productList.innerHTML = productsToDisplay
        .map(product => `
            <article
                class="product-item ${
                    product.quantity === 0 ? "out-of-stock" : ""
                }"
            >
                <h3>${product.name}</h3>

                <p>
                    Catégorie :
                    <strong>${product.category}</strong>
                </p>

                <p>
                    Prix :
                    <strong>
                        ${product.price.toLocaleString("fr-FR")} FCFA
                    </strong>
                </p>

                <p>
                    Quantité :
                    <strong>${product.quantity}</strong>
                </p>

                <p>
                    ${
                        product.quantity === 0
                            ? "Produit en rupture"
                            : "Produit disponible"
                    }
                </p>
            </article>
        `)
        .join("");

    updateDashboard();
};

/**
 * Ajoute un nouveau produit après validation du formulaire.
 */
const addProduct = event => {
    event.preventDefault();

    const name = document.querySelector("#productName").value.trim();
    const price = Number(
        document.querySelector("#productPrice").value
    );
    const quantity = Number(
        document.querySelector("#productQuantity").value
    );
    const category = document
        .querySelector("#productCategory")
        .value
        .trim();

    if (
        name === "" ||
        category === "" ||
        price < 0 ||
        quantity < 0
    ) {
        formMessage.textContent =
            "Veuillez renseigner correctement tous les champs.";

        formMessage.className = "error";
        return;
    }

    const newProduct = {
        id: crypto.randomUUID(),
        name,
        price,
        quantity,
        category,
        createdAt: new Date().toISOString()
    };

    products = [...products, newProduct];

    saveProducts();
    displayProducts();

    productForm.reset();

    formMessage.textContent = "Produit ajouté avec succès.";
    formMessage.className = "success";
};

/**
 * Filtre les produits selon le nom ou la catégorie.
 */
const searchProducts = event => {
    const searchTerm = event.target.value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter(product => {
        const productName = product.name.toLowerCase();
        const productCategory = product.category.toLowerCase();

        return (
            productName.includes(searchTerm) ||
            productCategory.includes(searchTerm)
        );
    });

    displayProducts(filteredProducts);
};

productForm.addEventListener("submit", addProduct);
searchInput.addEventListener("input", searchProducts);

displayProducts();