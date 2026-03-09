import { TatungApiResponse } from '../TatungApiResponse';

interface SendConfirmCodeOutput {
  ticket: string;               // 識別碼
  confirmCode: string;          // 驗證碼
  isSuccessful: boolean;        // 發送結果
  username: string;             // 會員帳號
  usernameType: 'MOBILE' | 'EMAIL'; // 會員帳號種類
}

/**
 * 發送驗證碼的回應類型
 */
export type SendConfirmCodeResponse = TatungApiResponse<SendConfirmCodeOutput>;