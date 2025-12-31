const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'retail_store'
});

connection.connect(err => {
    if (err) {
        console.error('Connection failed:', err.message);
        return;
    }
    console.log('Connected to MySQL successfully');
});

const query9 = `
SELECT 
    p.ProductName,
    COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
FROM Products p
LEFT JOIN Sales s ON p.ProductID = s.ProductID
GROUP BY p.ProductID, p.ProductName;
`;

connection.query(query9, (err, results) => {
    if (err) throw err;
    console.log('\nTotal Quantity Sold Per Product:');
    console.table(results);
});

const query10 = `
SELECT ProductName, StockQuantity
FROM Products
ORDER BY StockQuantity DESC
LIMIT 1;
`;

connection.query(query10, (err, results) => {
    if (err) throw err;
    console.log('\nProduct with Highest Stock:');
    console.table(results);
});

const query11 = `
SELECT * FROM Suppliers
WHERE SupplierName LIKE 'F%';
`;

connection.query(query11, (err, results) => {
    if (err) throw err;
    console.log('\nSuppliers Starting With F:');
    console.table(results);
});

const query12 = `
SELECT p.ProductID, p.ProductName
FROM Products p
LEFT JOIN Sales s ON p.ProductID = s.ProductID
WHERE s.SaleID IS NULL;
`;

connection.query(query12, (err, results) => {
    if (err) throw err;
    console.log('\nProducts Never Sold:');
    console.table(results);
});

const query13 = `
SELECT s.SaleID, p.ProductName, s.QuantitySold, s.SaleDate
FROM Sales s
INNER JOIN Products p ON s.ProductID = p.ProductID;
`;

connection.query(query13, (err, results) => {
    if (err) throw err;
    console.log('\nSales Details:');
    console.table(results);
    connection.end();
});
