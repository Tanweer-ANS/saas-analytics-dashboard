import SubscriptionCards from "../components/SubscriptionCards";
import RevenueByPlanChart from "../components/RevenueByPlanChart";
import { subscriptions } from "../utils/subscriptionsData";

const Subscriptions = () => {
  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Subscriptions</h2>
      <SubscriptionCards data={subscriptions} />
      <RevenueByPlanChart data={subscriptions} />
    </>
  );
};

export default Subscriptions;
