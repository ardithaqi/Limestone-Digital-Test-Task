-- W3Schools Try-It editor: https://www.w3schools.com/sql/trysql.asp?filename=trysql_select_all
-- Run one statement at a time. Row counts are for the default, unmodified database.

-- 1. Customers who used United Package: number of such orders and their total value.
--    Expected: 45 rows, first is Mère Paillarde (4 orders, 22013.9).
--    DISTINCT is needed because joining OrderDetails repeats an order once per product line.
--    Grouping includes CustomerID because customer names are not guaranteed to be unique.
SELECT
    c.CustomerName,
    c.Country,
    COUNT(DISTINCT o.OrderID) AS OrderCount,
    ROUND(SUM(od.Quantity * p.Price), 2) AS TotalValue
FROM Customers AS c
JOIN Orders AS o ON o.CustomerID = c.CustomerID
JOIN Shippers AS s ON s.ShipperID = o.ShipperID
JOIN OrderDetails AS od ON od.OrderID = o.OrderID
JOIN Products AS p ON p.ProductID = od.ProductID
WHERE s.ShipperName = 'United Package'
GROUP BY c.CustomerID, c.CustomerName, c.Country
ORDER BY TotalValue DESC, c.CustomerName;

-- 2. Customers with at least one order who never used United Package.
--    Expected: 29 rows. Filtering orders with "shipper <> United Package" would be wrong:
--    it keeps customers who used United Package for some orders and another shipper for others.
SELECT
    c.CustomerName,
    c.Country
FROM Customers AS c
WHERE EXISTS (
    SELECT 1
    FROM Orders AS o
    WHERE o.CustomerID = c.CustomerID
)
AND NOT EXISTS (
    SELECT 1
    FROM Orders AS o
    JOIN Shippers AS s ON s.ShipperID = o.ShipperID
    WHERE o.CustomerID = c.CustomerID
      AND s.ShipperName = 'United Package'
)
ORDER BY c.CustomerName;
