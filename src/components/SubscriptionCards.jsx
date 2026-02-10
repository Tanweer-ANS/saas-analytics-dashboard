const SubscriptionCards = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map(plan => (
        <div
          key={plan.plan}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow"
        >
          <p className="text-gray-500 dark:text-gray-400">{plan.plan}</p>
          <h3 className="text-2xl font-bold mt-2">
            {plan.users} users
          </h3>
          <p className="mt-1 text-green-600">
            ₹{plan.revenue}
          </p>
        </div>
      ))}
    </div>
  );
};

export default SubscriptionCards;
