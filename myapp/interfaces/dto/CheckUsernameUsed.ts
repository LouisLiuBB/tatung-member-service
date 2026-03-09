import { TatungApiResponse } from '../TatungApiResponse';

interface CheckUsernameUsedOutput {
  isLinked: boolean; // 是否已經連結帳號
  username: string; // 會員帳號
  usernameType: 'MOBILE' | 'EMAIL'; // 會員帳號種類 MOBILE、EMAIL 
  existMembers?: ExistMemberInfo; // 手機或Email關聯的會員資料 當判斷沒有連結到帳號時才有值
}

interface ExistMemberInfo {
  serialNumber: string;           // iMIS會員系統編號
  isLinked: boolean;              // 是否已經連結帳號
  isLineLinked: boolean;          // 是否已經連結LINE帳號
  hasECAccount: boolean;          // 是否有EC帳號。如果有EC帳號，在綁定帳號時，都需要驗證帳密。
  ECAccount: string | null;       // EC帳號。如果沒有EC帳號則為NULL
  name?: string;                  // 姓名
  maskedName?: string;            // 姓名(有遮蔽)
  memberCardNumber?: string;      // 會員卡號
  birthday?: string;              // 生日
  sex: string;                    // 性別 (建議僅用在註冊時帶入資料)
  zip: string;                    // 郵遞區號 (建議僅用在註冊時帶入資料)
  city: string;                   // 縣市 (建議僅用在註冊時帶入資料)
  district: string;               // 鄉鎮區 (建議僅用在註冊時帶入資料)
  address: string;                // 地址 (建議僅用在註冊時帶入資料)
  registerFrom: string;           // 註冊來源 [大同會員官網、e同購、活動、大同會員APP(舊)、APP]
  joinDate?: string;              // 入會日
  effectiveDate?: string;         // 起始日
  expiryDate?: string;            // 到期日
  lastBuyDate?: string;           // 最近消費日
  lastBuyStore?: string;          // 最近消費門市
  point?: number;                 // 累積點數
  ssoAccountId?: number;          // SSO帳號Id，0表示尚未有SSO帳號
  ssoUserAccount?: string;        // SSO帳號使用者名稱(舊系統使用)，空字串表示尚未有SSO帳號或使用者名稱不是Email
}

/**
 * 檢查使用者名稱是否已被使用的回應類型
 */
export type CheckUsernameUsedResponse = TatungApiResponse<CheckUsernameUsedOutput>;