import { Customer, CustomerDetail, CustomerStage, OrderStatus, Order, FollowUpMethod, FollowUpNote, ActivityLog } from '../types';

// Helpers
const getRandomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Mock Database
const MOCK_CUSTOMERS: Customer[] = Array.from({ length: 25 }).map((_, i) => {
  const stage = getRandomItem(Object.values(CustomerStage));
  let progress = 0;
  if (stage === CustomerStage.VISITOR) progress = 10;
  else if (stage === CustomerStage.POTENTIAL) progress = 35;
  else if (stage === CustomerStage.INTENT) progress = 75;
  else progress = 100;

  return {
    id: `CUST-${1000 + i}`,
    name: ['陈 Alice', '王 Bob', '张 Charlie', '刘 David', '张 Eva', '吴 Frank'][i % 6] + ` ${i}`,
    phone: `+86 138 0000 ${1000 + i}`,
    email: `user${1000 + i}@example.com`,
    language: i % 3 === 0 ? 'en' : 'zh',
    source: getRandomItem(['SEO', 'Ads', 'Referral', 'Direct']),
    stage: stage,
    progress: progress,
    lastActive: new Date(Date.now() - getRandomInt(0, 1000000000)).toISOString(),
    dropOffPoint: progress < 100 ? `Step ${Math.ceil(progress / 20)}` : undefined,
    tags: progress > 80 ? ['高价值'] : [],
    assignedAgent: getRandomItem(['顾问 A', '顾问 B', '客服团队']),
  };
});

const MOCK_ORDERS: Order[] = MOCK_CUSTOMERS.filter(c => 
  [CustomerStage.ORDERED, CustomerStage.ISSUED, CustomerStage.AFTERSALES].includes(c.stage)
).map((c, i) => ({
  id: `ORD-${2023000 + i}`,
  customerId: c.id,
  productName: getRandomItem(['Global Health Elite', 'Travel Secure Plus', 'Life Term 20']),
  insuranceCompany: getRandomItem(['AXA', 'Allianz', 'Cigna']),
  premium: getRandomInt(500, 5000),
  commission: getRandomInt(50, 500),
  status: c.stage === CustomerStage.ISSUED ? OrderStatus.ISSUED : OrderStatus.PENDING_PAY,
  createDate: new Date().toISOString(),
  policyHolder: c.name
}));

export const getCustomers = async (): Promise<Customer[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_CUSTOMERS), 400));
};

export const getCustomerById = async (id: string): Promise<CustomerDetail | null> => {
  const customer = MOCK_CUSTOMERS.find(c => c.id === id);
  if (!customer) return null;

  const orders = MOCK_ORDERS.filter(o => o.customerId === id);
  
  const notes: FollowUpNote[] = [
    {
      id: 'n1',
      date: new Date(Date.now() - 86400000).toISOString(),
      method: FollowUpMethod.PHONE,
      agent: '顾问 A',
      content: '客户询问了关于牙科保险的详细信息。',
      nextFollowUp: new Date(Date.now() + 86400000).toISOString()
    }
  ];

  const activity: ActivityLog[] = [
    {
      id: 'a1',
      type: 'visit',
      description: '访问产品页: Global Health',
      timestamp: new Date(Date.now() - 172800000).toISOString()
    },
    {
      id: 'a2',
      type: 'edit',
      description: '更新了家庭成员信息',
      timestamp: new Date(Date.now() - 90000000).toISOString()
    }
  ];

  return new Promise((resolve) => setTimeout(() => resolve({
    ...customer,
    orders,
    notes,
    activity
  }), 300));
};

export const getOrders = async (): Promise<Order[]> => {
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_ORDERS), 400));
};