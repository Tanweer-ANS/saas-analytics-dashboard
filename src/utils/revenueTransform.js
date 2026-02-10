export const transformRevenueData = (carts) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const revenueMap = {};

  months.forEach(month => {
    revenueMap[month] = 0;
  });

  carts.forEach((cart, index) => {
    const month = months[index % months.length];
    revenueMap[month] += cart.total;
  });

  return Object.keys(revenueMap).map(month => ({
    month,
    revenue: revenueMap[month],
  }));
};
