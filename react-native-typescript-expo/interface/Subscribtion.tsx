export enum EPlanType {
  Premium = "premium",
  Free = "free",
  Personal = "personal",
  Family = "family"
}
export const EPlanTypeTitle = (type: EPlanType) => {
  if (type === EPlanType.Family) return "Family";
  if (type === EPlanType.Free) return "Free";
  if (type === EPlanType.Personal) return "Personal";
  if (type === EPlanType.Premium) return "Premium";
  return `${type} - (no label)`;
}
export enum EAIType {
  LtdAIQrys = "ltd-ai-qrys",
  StandardAI = "standard-ai",
  EnhancedAI = "enhanced-ai",
  // LtdAIQrys = "ltd-ai-qrys",
}
export const EAITItle = (type: EAIType) => {
  if (type === EAIType.EnhancedAI) return "Enhanced AI";
  if (type === EAIType.StandardAI) return "Standard AI";
  if (type === EAIType.LtdAIQrys) return "Ltd AI Qrys";
  return "Undefined AI Type Have Not Title";
}
export interface IPlan {

  /**
   * id will be the documentId
   * each plan must have id
   */
  id: string,

  type: EPlanType,
  price: number,
  description: string,
  /**
   * priceOriginal is the biggest price that will be cutted :) 
   */
  priceOriginal: number,
  savePercent: boolean,
  current?: boolean,

  // storage will be number in GB
  storage: number,
  shared?: boolean,

  // Ah yes, number of the users :)
  countUsers: number,
  ai: EAIType,

  // when isInUse!==true that mean is not for using, the server should not load it, but it should not be deleted from the server, we will have users attached to old plans
  isInUse: boolean,
}
/*
No more demo plans, we will use from the file
export const DemoSubscribtions: IPlan[] = [
  {
    type: EPlanType.Premium,
    savePercent: true,
    price: 9.99,
    priceOriginal: 19.99,
    current: false,
    storage: 50,
    countUsers: 1,
    ai: EAIType.EnhancedAI,
    description: "Secure Storage, Basic Search, Enhanced AI. "
  } as IPlan,
  {
    type: EPlanType.Free,
    price: 0,
    priceOriginal: 0,
    current: true,
    storage: 1,
    countUsers: 1,
    ai: EAIType.LtdAIQrys,
    description: "Secure Storage, Basic Search, Ltd AI Qrys. "
  } as IPlan,
  {
    type: EPlanType.Personal,
    price: 4.99,
    priceOriginal: 4.99,
    storage: 5,
    countUsers: 1,
    ai: EAIType.StandardAI,
    description: "Secure Storage, Basic Search, Standar dAI. "
  } as IPlan,
  {
    type: EPlanType.Family,
    price: 14.99,
    priceOriginal: 14.99,
    shared: true,
    storage: 100,
    countUsers: 1,
    ai: EAIType.EnhancedAI,
    description: "Secure Storage, Basic Search, Enhanced AI. "
  } as IPlan,
];*/