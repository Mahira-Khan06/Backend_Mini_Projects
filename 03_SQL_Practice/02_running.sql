-- How much has each buyer spent after each purchase?
SELECT *,SUM(amount) OVER(PARTITION BY buyer ORDER BY id) AS running FROM sales ORDER BY buyer,id;
