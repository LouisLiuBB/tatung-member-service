import { TatungApiResponse } from '../TatungApiResponse';

export interface RegisterAccountInput {
  registerToken: string;        // 註冊通行碼 VerifyConfirmCodeResponse.registerToken
  name: string;                 // 姓名
  password: string;             // 密碼
  birthday: string;             // 生日
  sex: 'M' | 'F';               // 性別
  zip: string;                  // 郵遞區號
  city: string;                 // 縣市
  district: string;             // 鄉鎮區
  address: string;              // 地址
  mobile: string;               // 手機號碼
  email?: string;               // E-MAIL
  homePhoneArea?: string;       // 市話區碼
  homePhone?: string;           // 市話號碼
  homePhoneExtension?: string;  // 市話分機
  marketSurvey?: string;        // 行銷方式
  favoriteShop?: string;        // 喜愛門市代號
  clientId: string;             // ClientId
  clientSecret: string;         // ClientSecret
}

interface RegisterAccountOutput {
  serialNumber: string;      // 會員系統編號
  memberCardNumber?: string; // 會員卡號
  accountId?: number;        // SSO帳號Id
  ticket: string;            // Email驗證識別碼
  confirmCode: string;       // Email驗證碼
}

/**
 * 註冊帳號的回應類型
 */
export type RegisterAccountResponse = TatungApiResponse<RegisterAccountOutput>;