// Enums for Status Management
export enum CustomerStage {
  VISITOR = '访客', // Just landed
  POTENTIAL = '潜在客户', // Started filling form
  INTENT = '意向客户', // > 50% filled
  HIGH_INTENT = '高意向', // Reached payment
  ORDERED = '已下单',
  ISSUED = '已出单',
  AFTERSALES = '售后中'
}

export enum OrderStatus {
  CREATED = '已创建',
  PENDING_PAY = '待支付',
  PAID = '已支付',
  REVIEW = '审核中',
  ISSUED = '已出单',
  COMPLETED = '已完成',
  FAILED = '失败',
  REFUNDED = '已退款'
}

export enum FollowUpMethod {
  PHONE = '电话',
  WECHAT = '微信',
  EMAIL = '邮件',
  SMS = '短信'
}

// Interfaces
export interface ActivityLog {
  id: string;
  type: 'visit' | 'edit' | 'status_change' | 'payment_attempt';
  description: string;
  timestamp: string;
}

export interface FollowUpNote {
  id: string;
  date: string;
  method: FollowUpMethod;
  agent: string;
  content: string;
  nextFollowUp?: string;
}

export interface Order {
  id: string;
  customerId: string;
  productName: string;
  insuranceCompany: string;
  premium: number;
  commission: number; // Internal view only
  status: OrderStatus;
  createDate: string;
  policyHolder: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  language: 'zh' | 'en';
  source: 'SEO' | 'Ads' | 'Referral' | 'Direct';
  stage: CustomerStage;
  progress: number; // 0 to 100
  lastActive: string;
  dropOffPoint?: string; // e.g., "Step 3: Medical History"
  tags: string[];
  assignedAgent: string;
}

// Combined view for Detail Page
export interface CustomerDetail extends Customer {
  orders: Order[];
  notes: FollowUpNote[];
  activity: ActivityLog[];
}