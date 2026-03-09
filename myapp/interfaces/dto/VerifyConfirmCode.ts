import { TatungApiResponse } from '../TatungApiResponse';

interface VerifyConfirmCodeOutput {
  registerToken: string;          // 註冊通行碼
  isSuccessful: boolean;          // 驗證結果
  username: string;               // 會員帳號
  usernameType: 'MOBILE' | 'EMAIL'; // 會員帳號種類
}

/**
 * 驗證驗證碼的回應類型
 */
export type VerifyConfirmCodeResponse = TatungApiResponse<VerifyConfirmCodeOutput>;