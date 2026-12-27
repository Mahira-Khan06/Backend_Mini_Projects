-- Who spent the most? Keep ties.
WITH totals AS (SELECT buyer,SUM(amount) AS total FROM sales GROUP BY buyer)
SELECT *,DENSE_RANK() OVER(ORDER BY total DESC) AS place FROM totals;
