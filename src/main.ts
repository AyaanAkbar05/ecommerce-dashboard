
import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator";

console.log("Fetching data...");

fetchProductCatalog()
  .then((products) => {
    console.log("\nProduct Catalog:");
    console.table(products);

    const reviewPromises = products.map((product) =>
      fetchProductReviews(product.id)
        .then((reviews) => {
          console.log(`\nReviews for ${product.name}:`);
          console.table(reviews);
        })
        .catch((err) => {
          console.error(`Error fetching reviews for ${product.name}:`, err.message);
        })
    );

    return Promise.allSettled(reviewPromises);
  })
  .then(() => {
    return fetchSalesReport()
      .then((report) => {
        console.log("\nSales Report:");
        console.table([report]);
      })
      .catch((err) => {
        console.error("Error fetching sales report:", err.message);
      });
  })
  .catch((err) => {
    console.error("Error fetching product catalog:", err.message);
  })
  .finally(() => {
    console.log("\nAll API calls attempted. Process complete.");
  });
