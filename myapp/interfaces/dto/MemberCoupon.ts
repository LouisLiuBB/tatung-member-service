import { TatungApiResponse } from '../TatungApiResponse';

interface MemberVirCoupon {
    typeCount: number; // 優惠券種類數
    count: number; // 優惠券總張數
    unusedCount: number; // 未使用優惠券總張數
    usedCount: number; // 已使用優惠券總張數
    couponList: VirtualCouponInfo[]; // 優惠券列表
}

interface VirtualCouponInfo {
    expireDate: string; // 有效期限 格式為YYYYMMDD
    activity: string; // 活動名稱
    couponType: string; // 類型
    amount: number;  // 優惠券面額 目前有2種類型：滿千折百折價券、生日禮折價券
    quantity: number; // 持有張數
    status: string; // 狀態
    pictureURL: string; // 圖片URL
}

export type GetMemberVirCouponResponse = TatungApiResponse<MemberVirCoupon>;

interface MemberCoupon {
    couponSum: number; // 購物金總計
    goldCouponSum: number; // 黃金週購物幣總計
    couponList: CouponInfo[]; // 折價券列表
}

interface CouponInfo {
    name: string; // 活動名稱
    code: string; // 券號
    publishDate: string; // 贈送日
    credit: number; // 發送金額
    balance: number; // 餘額
    effectStartDate: string; // 生效日
    effectEndDate: string; // 有效期限
    status: string; // 狀態
    type?: string; // 折價券類型 (optional)
    remark?: string; // 備註 (optional)
    useRule?: string; // 使用條件 (optional, read only)
}

export type GetMemberCouponResponse = TatungApiResponse<MemberCoupon>;