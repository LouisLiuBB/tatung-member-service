import { TatungApiResponse } from '../TatungApiResponse';

export interface RegisterLinkInput {
  registerToken: string;        // 註冊通行碼 VerifyConfirmCodeResponse.registerToken
  ssoAccountId: number;         // SSO帳號Id
  serialNumber?: string;       // 會員系統編號
  needVerifyUserAccount: boolean; // 是否需要驗證帳號密碼
  ssoUserAccount?: string;     // SSO帳號使用者名稱(驗證用) 如果SSOAccountId不為0，且該帳號的UserAccount為Email格式，則需要提供此欄位與密碼進行身分驗證
  password: string;           // 密碼(驗證用以及綁定後更新資料庫使用)
  clientId: string;           // ClientId
  clientSecret: string;       // ClientSecret
}

interface RegisterLinkOutput {
  serialNumber: string;      // 會員系統編號
  memberCardNumber?: string; // 會員卡號
  accountId?: number;        // SSO帳號Id
}

/**
 * 註冊連結的回應類型
 */
export type RegisterLinkResponse = TatungApiResponse<RegisterLinkOutput>;
